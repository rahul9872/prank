function nextStep() {
    document.getElementById("step1").classList.add("hidden");
    document.getElementById("step2").classList.remove("hidden");
}

function moveNo() {
    const noBtn = document.getElementById("no");
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

function fakeYes() {
    document.getElementById("step2").classList.add("hidden");
    document.getElementById("fakeYes").classList.remove("hidden");

    setTimeout(() => {
        document.getElementById("fakeYes").classList.add("hidden");
        document.getElementById("step3").classList.remove("hidden");
        confettiBoom();
    }, 3500);
}

function confettiBoom() {
    for (let i = 0; i < 120; i++) {
        const conf = document.createElement("div");
        conf.innerText = "🎉";
        conf.style.position = "fixed";
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.top = "-10px";
        conf.style.fontSize = "22px";
        conf.style.animation = "fall 3s linear";
        document.body.appendChild(conf);

        setTimeout(() => conf.remove(), 3000);
    }
}
