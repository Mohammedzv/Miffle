// إنشاء النجوم
const stars = document.getElementById("stars");

for (let i = 0; i < 180; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDuration = (2 + Math.random() * 4) + "s";
    star.style.animationDelay = (Math.random() * 4) + "s";

    stars.appendChild(star);
}

// الرسائل
const messages = [

"يمكن الكلمات متكونش أغلى هدية...",

"لكن المشاعر الصادقة دايمًا ليها قيمة كبيرة.",

"أتمنى كل مرة تفتحي فيها الصفحة دي... تبتسمي.",

"لأنك تستحقي كل خير. 🌸",

"وجودك في حياة اللي حواليكي بيفرق أكتر مما تتخيلي. ✨"

];

const btn = document.getElementById("startBtn");
const text = document.getElementById("message");

btn.onclick = () => {

    btn.style.display = "none";

    showMessage(0);

};

// كتابة حرف حرف
function typeWriter(message, callback) {

    text.innerHTML = "";

    let i = 0;

    let timer = setInterval(() => {

        text.innerHTML += message.charAt(i);

        i++;

        if (i >= message.length) {

            clearInterval(timer);

            setTimeout(callback, 1800);

        }

    }, 45);

}

function showMessage(index) {

    if (index >= messages.length) {

        finish();

        return;

    }

    typeWriter(messages[index], () => {

        showMessage(index + 1);

    });

}

// النهاية
function finish() {

    document.body.style.transition = "2s";

    document.body.style.background = "#020817";

    setTimeout(() => {

        document.querySelector(".card").style.display = "none";

        const ending = document.getElementById("ending");

        ending.style.display = "flex";

    }, 2000);

}