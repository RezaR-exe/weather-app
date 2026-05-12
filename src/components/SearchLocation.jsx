import { useState } from "react"
import getWeatherData from "../api";


export default function SearchLocation({ onSearch }) {
    const [location, setLocation] = useState('');

    const handleChange = (e) => {
        setLocation(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = await getWeatherData(location);
        onSearch(data);
        setLocation('');
    }

    return (
            <div className='container is-widescreen'>
                <div className='notification is-primary'>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="location">Enter your current location: </label>
                        <input className='input' placeholder="Enter a location" onChange={handleChange} value={location} type="text" id='location' name='location' />
                    </form>
                </div>
            </div>
    )
}