const prisma = require("../config/prisma");

exports.listUsers = async (req, res) => {
  try {
    //code
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        enabled: true,
        address: true,
      },
    });
    res.send(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error1" });
  }
};
exports.changStatus = async (req, res) => {
  try {
    const { id, enabled } = req.body;
    console.log(id, enabled);
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { enabled: enabled },
    });

    res.send("Update Status Success");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.changRole = async (req, res) => {
  try {
    const { id, role } = req.body;
    console.log(id, role);
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { role: role },
    });

    res.send("Update Role Success");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.userCart = async (req, res) => {
  try {
    const { cart } = req.body;
    console.log(cart);
    console.log(req.user.id);

    const user = await prisma.user.findUnique({
      where: { id: Number(req.user.id) },
    });
    console.log(user);

    // ลบสินค้าจากตะกร้าเก่า
    await prisma.productOnCart.deleteMany({
      where: {
        cart: {
          orderedById: user.id,
        },
      },
    });

    // ลบ Cart เดิม
    await prisma.cart.deleteMany({
      where: { orderedById: user.id },
    });

    // เตรียมข้อมูลสินค้าใหม่
    let products = cart.map((item) => ({
      productId: item.id,
      count: item.count,
      price: item.price,
    }));
    let cartTotal = products.reduce(
      (sum, item) => sum + item.price * item.count,
      0
    );
    const newCart = await prisma.cart.create({
      data: {
        products: {
          create: products,
        },
        cartTotal: cartTotal,
        orderedById: user.id,
      },
    });
    console.log(newCart);
    res.send("Add Cart Ok");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Erro1r" });
  }
};

exports.getUserCart = async (req, res) => {
  try {
    const cart = await prisma.cart.findFirst({
      where: {
        orderedById: Number(req.user.id),
      },
      include: {
        products: {
          include: {
            product: true,
          },
        },
      },
    });

    res.json({
      products: cart.products,
      cartTotal: cart.cartTotal,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.emptyCart = async (req, res) => {
  try {
    const cart = await prisma.cart.findFirst({
      where: { orderedById: Number(req.user.id) },
    });

    if (!cart) {
      return res.status(400).json({ message: "No Cart" });
    }

    await prisma.productOnCart.deleteMany({
      where: { cartId: cart.id },
    });
    const result = await prisma.cart.deleteMany({
      where: { orderedById: Number(req.user.id) },
    });
    console.log(result);
    res.json({
      message: "Cart Empty Success",
      deletedCount: result.count,
    });

    res.send("Cart has been emptied.");
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.saveAddress = async (req, res) => {
  try {
    const { address } = req.body;
    console.log(address);
    const addressUser = await prisma.user.update({
      where: {
        id: Number(req.user.id),
      },
      data: {
        address: address,
      },
    });
    res.json({ ok: true, message: "Address update success" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.saveOrder = async (req, res) => {
  try {
    /// step 1: ดึงข้อมูลตะกร้าสินค้าของผู้ใช้จากฐานข้อมูล
    const userCart = await prisma.cart.findFirst({
      where: {
        orderedById: Number(req.user.id), // ใช้ id ของ user ที่ได้จาก token
      },
      include: { products: true }, // รวมข้อมูลสินค้าใน cart ด้วย
    });

    // ✅ ตรวจสอบว่า cart ว่างหรือไม่
    if (!userCart || userCart.products.length === 0) {
      return res.status(400).json({ message: "Cart is Empty", ok: false });
    }

    // ✅ ตรวจสอบจำนวนสินค้าใน stock
    for (const item of userCart.products) {
      // ดึงข้อมูลสินค้าแต่ละตัวจากตาราง Product
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        select: { quantity: true, title: true }, // เอาเฉพาะ field ที่จำเป็น
      });

      // ถ้าจำนวนที่ผู้ใช้สั่งมากกว่าของที่มีใน stock → หยุดและแจ้ง error
      if (!product || item.count > product.quantity) {
        return res.status(400).json({
          ok: false,
          message: `Not enough quantity for ${
            product?.title || "product"
          } (หมด)`,
        });
      }
    }

    // ✅ ถ้าจำนวนสินค้าเพียงพอ → บันทึกคำสั่งซื้อ (Order)
    const order = await prisma.order.create({
      data: {
        // เพิ่มรายการสินค้าใน order
        products: {
          create: userCart.products.map((item) => ({
            productId: item.productId,
            count: item.count,
            price: item.price,
          })),
        },
        // เชื่อมความสัมพันธ์กับ user
        orderedBy: {
          connect: { id: req.user.id },
        },
        // รวมราคาสินค้าทั้งหมดใน order
        cartTotal: userCart.cartTotal,
      },
    });

    // ✅ เตรียมข้อมูลเพื่ออัปเดตจำนวนสินค้าคงเหลือใน stock
    const update = userCart.products.map((item) => ({
      where: { id: item.productId },
      data: {
        quantity: { decrement: item.count }, // ลดจำนวน stock ลงตามที่สั่งซื้อ
        sold: { increment: item.count }, // เพิ่มจำนวนสินค้าที่ขายออก
      },
    }));

    console.log(update); // debug ดูข้อมูลการอัปเดตสินค้า

    // ✅ ใช้ Promise.all เพื่ออัปเดตสินค้าทั้งหมดพร้อมกัน (เร็วกว่า loop ทีละตัว)
    await Promise.all(update.map((updated) => prisma.product.update(updated)));

    // ✅ ลบ cart ของผู้ใช้หลังจากสั่งซื้อสำเร็จ
    await prisma.cart.deleteMany({
      where: { orderedById: Number(req.user.id) },
    });

    // ✅ ส่ง response กลับไปหา client
    res.json({ ok: true, order });
  } catch (err) {
    // ❌ ถ้ามี error เกิดขึ้น จะมาอยู่ที่นี่
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.getOrder = async (req, res) => {
  try {
    /**
     * STEP 1 - ดึงคำสั่งซื้อ (orders) ของผู้ใช้ที่ล็อกอินอยู่
     *
     * - prisma.order.findMany(...) : เรียก Prisma Client เพื่อดึงข้อมูลจากตาราง Order
     * - where: { orderedById: Number(req.user.id) }
     *   - เราใช้ orderedById เป็นเงื่อนไข เพื่อดึงคำสั่งซื้อของ user เดียวกันกับ token
     *   - Number(req.user.id) : แปลง id จาก token (string) เป็น number เพื่อให้ match กับ schema (Int)
     *   - หาก req.user ไม่มีค่า หรือ req.user.id เป็น undefined จะทำให้ค่าเป็น NaN → query จะไม่เจอผลลัพธ์หรืออาจ error
     *
     * - include:
     *   - ดึงความสัมพันธ์ products ของ Order ด้วย (ซึ่งเป็น array ของ ProductOnOrder)
     *   - ใน products.include ให้ดึง product ด้วย (ข้อมูลสินค้าแต่ละตัวที่ถูกสั่ง)
     *
     * ตัวอย่างผลลัพธ์ (orders) จะมีลักษณะ:
     * [
     *   {
     *     id: 1,
     *     cartTotal: 1500,
     *     orderedById: 14,
     *     products: [
     *       { id: 1, productId: 5, count: 2, price: 300, product: { id: 5, title: 'Shoe' } },
     *       ...
     *     ],
     *     createdAt: '2025-10-21T...'
     *   },
     *   ...
     * ]
     */
    const orders = await prisma.order.findMany({
      where: {
        orderedById: Number(req.user.id),
      },
      include: {
        products: {
          include: {
            product: true,
          },
        },
      },
    });

    /**
     * STEP 2 - ตรวจสอบผลลัพธ์
     * - ถ้า orders เป็น array ว่าง (length === 0) หมายถึง user นี้ยังไม่มีคำสั่งซื้อ
     * - เราส่ง 400 กับข้อความ "No Orders" เพื่อให้ client ทราบสถานะว่าไม่มีข้อมูล
     *
     * หมายเหตุ:
     * - ถ้าต้องการให้ response เป็น 200 แต่คืน array ว่างแทน ก็แก้เป็น:
     *    if (orders.length === 0) return res.json({ ok: true, orders: [] });
     * - เลือกวิธีตามความหมายของ API ที่คุณต้องการ (404/400 vs 200+empty)
     */
    if (orders.length === 0) {
      return res.status(400).json({ ok: false, message: "No Orders" });
    }

    /**
     * STEP 3 - ส่ง response กลับให้ client
     * - res.json({ ok: true, orders }) : ส่งข้อมูล orders พร้อม flag ok: true
     * - ควรส่งข้อมูลให้ชัดเจน เช่น pagination (limit/offset) หรือเรียงลำดับ (orderBy) ถ้าจำนวนเยอะ
     */
    res.json({ ok: true, orders });

    /**
     * DEBUG:
     * - console.log(orders) ช่วยดูโครงสร้างข้อมูลที่ได้จริงใน terminal
     * - ลบบรรทัดนี้ใน production หรือเปลี่ยนเป็น logger ระดับ debug
     */
    console.log(orders);
  } catch (err) {
    /**
     * ERROR HANDLING:
     * - ถ้าเกิดข้อผิดพลาดใด ๆ (เช่น Prisma error, req.user undefined, DB connection) จะเข้ามาที่ catch
     * - log ข้อความ err เพื่อช่วย debug
     * - ส่ง 500 กลับ client พร้อมข้อความทั่วไป (ไม่ควรส่ง stack trace ใน production)
     */
    console.log("❌ getOrder error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
