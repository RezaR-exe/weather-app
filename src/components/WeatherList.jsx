import WeatherCard from "./WeatherCard"
import { useState } from 'react';
import { GrLinkNext } from "react-icons/gr";
import { GrLinkPrevious } from "react-icons/gr";

export default function WeatherList({ locationInfo }) {
    const renderedCards = locationInfo?.days?.map((info, index) => <WeatherCard key={index} locationObject={info} timeZone={locationInfo.timezone} />);
    const [cardItemIterator, setCardItemIterator] = useState(0);
    const [cardItem, setCardItem] = useState(renderedCards?.[0] || null);
    
    const handleNext = () => {
        if (!renderedCards) return;
        const nextIndex = cardItemIterator + 1;
        if (nextIndex < renderedCards.length) {
            setCardItemIterator(nextIndex);
            setCardItem(renderedCards[nextIndex]);
        }
    }
    
    const handlePrevious = () => {
        if (!renderedCards) return;
        const prevIndex = cardItemIterator - 1;
        if (prevIndex >= 0) {
            setCardItemIterator(prevIndex);
            setCardItem(renderedCards[prevIndex]);
        }
    }

    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row', paddingTop: '100px', width: '100%' }}>
            <button onClick={handlePrevious} style={{ padding: '15px', fontSize: '32px', border: 'none', background: 'none', cursor: 'pointer' }}><GrLinkPrevious size={48} /></button>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                {cardItem}
            </div>
            <button onClick={handleNext} style={{ padding: '15px', fontSize: '32px', border: 'none', background: 'none', cursor: 'pointer' }}><GrLinkNext size={48} /></button>
        </div>
    )
}