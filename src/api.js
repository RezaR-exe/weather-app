const key = 'QF3ZE69UVYWVWREAHZ4PYKXYE'
import axios from 'axios'

const getWeatherData = async (location) => {
    try {
            const weatherData = await axios.get(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}`, {
                params: {
                    'key': key,
                    'unitGroup': 'metric',
                    'contentType': 'json'
                }
            })
    return weatherData.data
    } catch (e) {
        console.error(e)
        return;
    }
}


export default getWeatherData;







