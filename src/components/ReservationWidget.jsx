import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function ReservationWidget({ t, restaurantName, cityDisplay }) {
  const [calYear, setCalYear] = useState(2027);
  const [calMonth, setCalMonth] = useState(0); // January 2027
  const [selectedDate, setSelectedDate] = useState(null);
  const [guests, setGuests] = useState("2");
  const [time, setTime] = useState("");
  const [feedback, setFeedback] = useState("");

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const offset = (firstDay + 6) % 7; // Mon = 0
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedDate) {
      setFeedback("Please select a preferred date on the calendar.");
      return;
    }
    if (!time) {
      setFeedback("Please select a seating time.");
      return;
    }
    setFeedback(
      `Reservation requested at ${restaurantName} (${cityDisplay}) for ${guests} guest(s) on ${selectedDate} at ${time}.`
    );
  };

  return (
    <form className="reservation-card" onSubmit={handleSubmit}>
      <div className="calendar-box">
        <div className="calendar-header">
          <button
            type="button"
            className="cal-nav-btn"
            onClick={prevMonth}
            aria-label="Previous month"
          >
            <ChevronLeft size={17} />
          </button>
          <span className="calendar-month">
            {MONTH_NAMES[calMonth]} {calYear}
          </span>
          <button
            type="button"
            className="cal-nav-btn"
            onClick={nextMonth}
            aria-label="Next month"
          >
            <ChevronRight size={17} />
          </button>
        </div>

        <div className="calendar-weekdays">
          <span>Mo</span>
          <span>Tu</span>
          <span>We</span>
          <span>Th</span>
          <span>Fr</span>
          <span>Sa</span>
          <span>Su</span>
        </div>

        <div className="calendar-days">
          {Array.from({ length: offset }).map((_, i) => (
            <span key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(
              day
            ).padStart(2, "0")}`;
            return (
              <button
                key={dateStr}
                type="button"
                className={`cal-day ${selectedDate === dateStr ? "is-selected" : ""}`}
                onClick={() => {
                  setSelectedDate(dateStr);
                  setFeedback("");
                }}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      <div className="reservation-side">
        <div className="reservation-controls">
          <label className="field-group">
            <span className="field-label">{t.res.guests}</span>
            <select
              className="field-select"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Person</option>
              <option value="2">2 People</option>
              <option value="3">3 People</option>
              <option value="4">4 People</option>
              <option value="6">6 People (Private Counter)</option>
            </select>
          </label>

          <label className="field-group">
            <span className="field-label">{t.res.time}</span>
            <select
              className="field-select"
              value={time}
              onChange={(e) => {
                setTime(e.target.value);
                setFeedback("");
              }}
              required
            >
              <option value="">Select</option>
              <option value="18:00">18:00 — First Seating</option>
              <option value="19:30">19:30 — Prime Counter</option>
              <option value="21:00">21:00 — Late Seating</option>
            </select>
          </label>
        </div>

        <button type="submit" className="reserve-submit-btn">
          {t.res.bookNow}
        </button>
        <p className="reservation-feedback" aria-live="polite">
          {feedback}
        </p>
      </div>
    </form>
  );
}
