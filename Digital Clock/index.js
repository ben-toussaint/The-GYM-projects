function TimeUpdater(){
    const now= new Date();
    let hours= now.getHours();
    const merdian= hours >=12? "PM":"AM";
    hours=hours%12||12;
    hours=hours.toString().padStart(2,0);
    const minutes= now.getMinutes().toString().padStart(2,0);
    const seconds= now.getSeconds().toString().padStart(2,0);
    const Timestring=`${hours}:${minutes}:${seconds} ${merdian}`;
    document.getElementById("clock").textContent= Timestring;
}

TimeUpdater();

setInterval(TimeUpdater, 1000);
