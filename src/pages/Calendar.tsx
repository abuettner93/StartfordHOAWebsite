import PageHeader from '../components/PageHeader';

const CAL_SRC =
  'https://calendar.google.com/calendar/embed?src=c_026355d5c3c23e76b702e6fd88e2a962330ae79ea8b3a81712dc1ea0c716e742%40group.calendar.google.com&ctz=America%2FChicago';

export default function Calendar() {
  return (
    <>
      <PageHeader
        number="04."
        eyebrow="Gatherings & Meetings"
        title={<>The <span className="italic text-terracotta">Calendar</span>.</>}
        intro="Upcoming community events and meetings, kept in sync with our Google Calendar."
      />

      <div className="editorial-rule max-w-[1400px] mx-auto" />

      <section className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="border hairline overflow-hidden bg-white">
          {/* Phones and tablets: list (agenda) view so event names aren't cut off */}
          <iframe
            src={`${CAL_SRC}&mode=AGENDA`}
            title="Stratford Place HOA Calendar (list view)"
            className="w-full h-[600px] block lg:hidden"
            style={{ border: 0 }}
            frameBorder={0}
          />
          {/* Desktop: full month view */}
          <iframe
            src={`${CAL_SRC}&mode=MONTH`}
            title="Stratford Place HOA Calendar"
            className="w-full h-[700px] hidden lg:block"
            style={{ border: 0 }}
            frameBorder={0}
            scrolling="no"
          />
        </div>
      </section>
    </>
  );
}
