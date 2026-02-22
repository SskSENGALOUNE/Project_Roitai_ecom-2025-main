// controllers/order.controller.js
const prisma = require("../config/prisma");

/**
 * เปลี่ยนสถานะของคำสั่งซื้อ (Change Order Status)
 * Method: PUT or PATCH
 * Body: { orderId: number|string, orderStatus: string }
 */
exports.changeOrderStatus = async (req, res) => {
  try {
    const { orderId, orderStatus } = req.body;

    // Basic validation
    if (orderId === undefined || orderStatus === undefined) {
      return res
        .status(400)
        .json({ message: "orderId and orderStatus are required" });
    }

    const id = typeof orderId === "string" ? parseInt(orderId, 10) : orderId;
    if (Number.isNaN(id)) {
      return res
        .status(400)
        .json({ message: "orderId must be a number or numeric string" });
    }
    if (typeof orderStatus !== "string" || orderStatus.trim() === "") {
      return res
        .status(400)
        .json({ message: "orderStatus must be a non-empty string" });
    }

    // ตรวจสอบว่ามี order นี้หรือไม่
    const existing = await prisma.order.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: "Order not found" });
    }

    // อัปเดตสถานะ
    const orderUpdate = await prisma.order.update({
      where: { id },
      data: { orderStatus: orderStatus.trim() },
    });

    return res.status(200).json(orderUpdate);
  } catch (err) {
    console.error("changeOrderStatus error:", err);

    // หากต้องการตรวจจับ Prisma specific error (เช่น P2025) แทนการใช้ findUnique ข้างบน ก็ทำได้:
    // if (err?.code === "P2025") return res.status(404).json({ message: "Order not found" });

    return res.status(500).json({ message: "Server Error" });
  }
};

exports.getOrderAdmin = async (req, res) => {
  try {
    // เพิ่มตัวอย่าง pagination (optional)
    const { page = 1, perPage = 50 } = req.query;
    const take = Math.min(parseInt(perPage, 10) || 50, 200);
    const skip = ((parseInt(page, 10) || 1) - 1) * take;

    const orders = await prisma.order.findMany({
      include: {
        products: {
          include: {
            product: true,
          },
        },
        orderedBy: {
          select: {
            id: true,
            email: true,
            address: true,
          },
        },
      },
      orderBy: { createdAt: "desc" }, // ถ้ามีฟิลด์ createdAt
      skip,
      take,
    });

    return res.status(200).json(orders);
  } catch (err) {
    console.error("getOrderAdmin error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};
