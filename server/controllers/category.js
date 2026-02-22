// เพิ่ม req และ res ใน Argument ของฟังก์ชัน

const prisma = require("../config/prisma");

exports.create = async (req, res) => {
  try {
    //code
    const { name } = req.body;
    const category = await prisma.category.create({
      data: {
        name: name,
      },
    });
    res.send(category);
  } catch (err) {
    console.log(err);
    // ตรวจสอบให้แน่ใจว่าคุณมีการจัดการข้อผิดพลาดด้วย
    res.status(500).json({ message: "Server Error" });
  }
};
exports.list = async (req, res) => {
  try {
    const category = await prisma.category.findMany();
    res.send(category);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await prisma.category.delete({
      where: {
        id: Number(id),
      },
    }); 
    res.send(category);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
