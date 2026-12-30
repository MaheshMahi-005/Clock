function Clock(){
    const date = new Date;
    let hours =date.getHours().toString().padStart(2,0);
    const merd = hours > 12 ? "PM" : "AM";
    // hours =hours%12 || 12;
    // hours =hours.toString().padStart(2,0);

    const minutes= date.getMinutes().toString().padStart(2,0);
    const seconds =date.getSeconds().toString().padStart(2,0);

    const timeClock =`${hours}:${minutes}:${seconds} ${merd}`;
    document.getElementById("clock-time").textContent =timeClock;

}


Clock();
setInterval(Clock,1000);