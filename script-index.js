import { db } from './firebase-config.js';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

let order = [];

document.querySelectorAll('.item button').forEach(btn => {
  btn.onclick = () => {
    const item = btn.parentElement;
    order.push({
      name: item.dataset.name,
      price: parseInt(item.dataset.price)
    });
    alert(`Đã chọn ${item.dataset.name}`);
  };
});

document.getElementById('orderBtn').onclick = async () => {
  if (order.length === 0) return alert("Bạn chưa chọn món nào!");
  await addDoc(collection(db, "orders"), {
    items: order,
    createdAt: serverTimestamp()
  });
  alert("Đã đặt hàng!");
  order = [];
};
