import Link from "next/link";
import Image from "next/image";

interface EventCardProps {
  slug: string;
  title: string;
  image: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ slug, title, image, location, date, time }: EventCardProps) => {
  return (
    <li>
      <Link href={`/events/${slug}`} id='event-card'>
        <Image 
          src={image} 
          alt={title} 
          width={410} 
          height={300} 
          className='poster'
        />
        
        <p className="title">{title}</p>
        
        <div className="datetime">
          <div>
            <Image 
              src="/icons/calendar.svg" 
              alt="date" 
              width={16} 
              height={16} 
            />
            <span>{date}</span>
          </div>
          <div>
            <Image 
              src="/icons/clock.svg" 
              alt="time" 
              width={16} 
              height={16} 
            />
            <span>{time}</span>
          </div>
        </div>
        
        <p className="text-light-200 text-sm font-light">{location}</p>
      </Link>
    </li>
  )
}

export default EventCard

//https://github.com/SUGANIDHI/DevEvent