const request = require("request");

const openweathermap = {
    BASE_URL:"https://api.openweathermap.org/data/2.5/weather?q=",
    SECRET_KEY:"41e28ff61dbb5f0941aead7f3cba7b76"
}

const weatherData = (address,callback) =>
{
    const url = openweathermap.BASE_URL + encodeURIComponent(address)+ "&APPID=" + openweathermap.SECRET_KEY;
    console.log(url);
     request({url,json: true},(error,data)=>{
        if(error){
            callback(true, "Unable to fetch data, plz try again"+ error);
        }
        callback(false,data?.body);
     })
};
module.exports = weatherData;
