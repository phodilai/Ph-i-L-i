import { db, messaging, getToken } from './firebase-config.js';
import { collection, onSnapshot, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const orderList = document.getElementById('orderList');
const tokenList = new Set();

onSnapshot(query(collection(db, "orders"), orderBy("createdAt", "desc")), (snapshot) => {
  orderList.innerHTML = '';
  snapshot.forEach(doc => {
    const data = doc.data();
    const li = document.createElement('li');
    li.innerText = data.items.map(i => i.name).join(', ');
    orderList.appendChild(li);
  });

  // Gửi thông báo đẩy khi có đơn mới
  fetch("https://fcm.googleapis.com/fcm/send", {
    method: "POST",
    headers: {
      Authorization: "BJXPaiZL-lYNsbU_u59EnHXFq4o6eb2QvaNpNGVzY9NxhUNhLJmMFN46iuXPJNyFIfWOroXYblJ4HiClDoUA6ic",  // <-- bạn cần thay key này
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      to: "/topics/orders",
      notification: {
        title: "Đơn hàng mới",
        body: "Bạn có đơn hàng mới cần xử lý!"
      }
    })
  });
});
