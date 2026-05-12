import SearchLocation from "./components/SearchLocation"
import { useState } from 'react';
import WeatherList from "./components/WeatherList";


export default function App() {
    const [locationInfo, setLocationInfo] = useState({});

    const handleLocationSearch = (location) => {
        setLocationInfo({ ...location });
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
            <SearchLocation onSearch={handleLocationSearch} />
            <div style={{ display: 'flex', alignContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
                <WeatherList locationInfo={locationInfo} />
            </div>  
        </div>
    )
}