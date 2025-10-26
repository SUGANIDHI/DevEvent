import ExploreBtn from "@/components/ExploreBtn"
import EventCard from "@/components/EventCard"
import { events } from "@/lib/constants"

const page = () => {
  return (
    <section>
      <h1 className="text-center">The Hub for dev Every Events <br />Events you</h1>
      <p className="text-center mt-5">Hackathons, Meetup</p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Feature Events</h3>
        <ul className="events">
          {events.map((event) => (
            <EventCard 
              key={event.slug}
              slug={event.slug}
              image={event.image}
              title={event.title}
              location={event.location}
              date={event.date}
              time={event.time}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default page