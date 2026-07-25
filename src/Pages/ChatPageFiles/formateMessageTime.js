export function formateMessageTime(dateString){
    if(!dateString) return "";

    const date = new Date(dateString);
    const now =new Date();

    const isToday=date.toDateString()===now.toDateString();

    const yesterday=new Date();
    yesterday.setDate(now.getDate()-1);

    const isYesterday=date.toDateString()===yesterday.toDateString();

    const time=date.toLocaleTimeString([], {
        hour : "2-digit",
        minute : "2-digit",
        hour12: true
    });
    

    if(isToday) return `Today, ${time}`;
    if(isYesterday) return `Yesterday, ${time}`;

    return date.toLocaleDateString([], {
        day:"numeric",
        month:"short"
    }) + `, ${time}`;
    

}