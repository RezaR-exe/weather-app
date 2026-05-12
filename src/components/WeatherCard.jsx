import rain from '../assets/rain.jpg'
import { useState } from 'react';
import useTimezoneResolver from '../hooks/use-timezone-resolver';
import { MdNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";
import { BsCloudRainHeavy } from "react-icons/bs";
import { IoIosCloudy } from "react-icons/io";
import { CiSun } from "react-icons/ci";
import { FaRegMoon } from "react-icons/fa";

export default function WeatherCard({ locationObject, timeZone }) {
    const elementsToShowPerPage = 5;
    const normalizedTimeZone = useTimezoneResolver(timeZone);
    const [currentPage, setPage] = useState(1);
    const [elements, setElements] = useState(locationObject.hours.slice((elementsToShowPerPage * currentPage), (elementsToShowPerPage * currentPage) + elementsToShowPerPage));

    const handleIcon = (iconName) => {
        switch (iconName) {
            case 'rain':
                return <BsCloudRainHeavy />
            case 'cloudy':
                return <IoIosCloudy />
            case 'clear-day':
                return <CiSun />
            case 'clear-night':
                return <FaRegMoon />
            default:
                <CiSun />
        } 
    }

    const renderedElements = elements.map((hour, index) => <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>{handleIcon(locationObject.icon)}<p key={index}>{hour.temp}</p></div>)

    const handleNext = () => {
        if (currentPage === elementsToShowPerPage) {
            return
        } else {
        setPage(currentPage+1);
        setElements(locationObject.hours.slice((elementsToShowPerPage * currentPage), (elementsToShowPerPage * currentPage) + elementsToShowPerPage))
        }

    }

    const handlePrevious = () => {
        if (currentPage === 0) {
            return
        } else {
        setPage(currentPage-1);
        setElements(locationObject.hours.slice((elementsToShowPerPage * currentPage), (elementsToShowPerPage * currentPage) + elementsToShowPerPage))
        }
    }

    return (
        <div className='card' style={{ width: '550px' }}>
            <div className='card-image'>
                    <figure style={{ position: 'relative' }} className='image is-4by3'>
                    <img src={rain} alt="placeholder" />
                </figure>
                <p style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} className='title is-4'>{locationObject.temp}OC</p>
                <div className='card-content'>
                    <div className='media'>
                        <div className='media-left'>
                            
                            
                        </div>
                        <div className='media-content'>
                            <p className='subtitle is-6'>{locationObject.conditions}</p>
                            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', gap: '15px' }}>
                                <p className='subtitle is-6'>{locationObject.datetime}</p>
                                <p className='subtitle is-6'>{normalizedTimeZone}</p>
                            </div>
                        </div>
                    </div>
                       <div className='content' style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button style={{ border: '1px solid gray', borderRadius: '99px', padding: '5px' }} onClick={handlePrevious}><GrFormPrevious /></button>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            {renderedElements}
                        </div>
                        <button style={{ border: '1px solid gray', borderRadius: '99px', padding: '5px' }} onClick={handleNext}><MdNavigateNext /></button>
                        </div>
                </div>
            </div>
        </div>
    )
}