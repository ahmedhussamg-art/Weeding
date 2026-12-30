const eventDate = new Date("2027-05-23T20:00:00+02:00");
function updateCountdown(){
  const diff = eventDate.getTime() - Date.now();
  if(diff <= 0){ document.querySelector(".countdown").innerHTML = "<strong>THE DAY IS HERE!</strong>"; return; }
  const d=Math.floor(diff/86400000), h=Math.floor(diff/3600000)%24, m=Math.floor(diff/60000)%60, s=Math.floor(diff/1000)%60;
  document.getElementById("days").textContent=d;
  document.getElementById("hours").textContent=String(h).padStart(2,"0");
  document.getElementById("minutes").textContent=String(m).padStart(2,"0");
  document.getElementById("seconds").textContent=String(s).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown,1000);

const cal=document.getElementById("calendar");
["Su","Mo","Tu","We","Th","Fr","Sa"].forEach(x=>{const e=document.createElement("span");e.className="weekday";e.textContent=x;cal.appendChild(e)});
const first=new Date(2027,4,1).getDay(), total=31;
for(let i=0;i<first;i++) cal.appendChild(document.createElement("span"));
for(let d=1;d<=total;d++){const e=document.createElement("span");e.textContent=d;if(d===23)e.className="wedding-day";cal.appendChild(e)}
const start=new Date("2027-05-23T20:00:00+02:00"), end=new Date("2027-05-23T23:59:00+02:00");
const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Ahmed and Salma//Wedding//EN","BEGIN:VEVENT","UID:ahmed-salma-20270523@example.com","DTSTAMP:20261230T000000Z","DTSTART:20270523T180000Z","DTEND:20270523T215900Z","SUMMARY:Ahmed Hussam & Salma Magdy Wedding","LOCATION:Alaaly Alazem Mosque","END:VEVENT","END:VCALENDAR"].join("\\r\\n");
const link=document.getElementById("calendarLink");
link.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));link.download="Ahmed-and-Salma-Wedding.ics";

document.getElementById("wishForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("guestName").value.trim(), wish=document.getElementById("guestWish").value.trim();
  if(!name||!wish)return;
  const item=document.createElement("div");item.className="wish";
  const b=document.createElement("b");b.textContent=name;
  const p=document.createElement("p");p.textContent=wish;
  item.append(b,p);const box=document.getElementById("wishes");
  const empty=box.querySelector(".empty");if(empty)empty.remove();box.prepend(item);
  e.target.reset();
});
