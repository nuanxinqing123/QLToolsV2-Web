export function dateToDateStr(dateStr:any) {
  try {
    console.log(111,dateStr)
    // const regex = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?\+\d{2}:\d{2}/;
    // return dateStr.replace(regex, (match:any) => {
    //   return match.slice(0, 10) + " " + match.slice(11, 19);
    // });
      const match =  dateStr.split(".")[0].replace("T", " ").replace("Z", " ");
      return match.slice(0, 10) + " " + match.slice(11, 19);
  }
  catch(e){
    return dateStr;
  }
}
