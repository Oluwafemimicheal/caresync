import { FaStickyNote } from "react-icons/fa";
import { FaNotesMedical } from "react-icons/fa6";

const cardData = [
  {
    title: "Total Consultation",
    total: 6,
    icon: <FaStickyNote />,
  },
  {
    title: "Total Appointment",
    total: 2,
    icon: <FaNotesMedical />,
  },
];

const Overview = () => {
  return (
    <div className="w-250 mx-auto space-y-5 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome, Oluwafemi</h1>
          <div className="text-gray-600">
            <p>Here's what's happening with your health today.</p>
            <small className="text-sm">
              Patient: <span>Oluwafem Michael</span>
            </small>
          </div>
        </div>

        <div>
          <button className="bg-blue-700 text-white shadow px-5 py-2 rounded-md font-semibold hover:shadow-lg">
            + Book Appointment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="bg-white shadow h-40 rounded-md p-5 space-y-3"
          >
            <div className="w-8 h-8 flex justify-center items-center rounded-sm bg-gray-200/50">
              {card.icon}
            </div>
            <p className="text-gray-500">{card.title}</p>
            <h2 className="text-2xl font-bold">{card.total}</h2>
          </div>
        ))}
        <div className="bg-blue-700 shadow h-40 rounded-md p-5  text-white">
          <h2 className="font-bold text-lg">Upcoming Appointment</h2>
          <p className="text-gray-200">No upcoming appointment found.</p>
          <button className="w-full mt-5 bg-white text-blue-700 shadow px-5 py-2 rounded-md font-semibold hover:shadow-lg cursor-pointer hover:opacity-90">
            View Appointments
          </button>
        </div>
      </div>

      <div className="bg-white shadow rounded-md h-50">
        <div className="flex justify-between items-center p-5">
          <h2 className="font-semibold text-md text-gray-700 ">
            Recent Payment History
          </h2>
          <h3 className="text-blue-700 font-semibold text-xs">
            Card: HPT-2026-D6EFC
          </h3>
        </div>

        <div className="grid grid-cols-5 items-center py-3 px-5 uppercase text-xs bg-gray-50 font-bold text-gray-600">
          <p>service</p>
          <p>Date</p>
          <p>Amount</p>
          <p>Status</p>
          <p>Action</p>
        </div>
      </div>

      <div className="bg-white shadow rounded-md h-50">
        <div className="flex justify-between items-center p-5">
          <h2 className="font-semibold text-md text-gray-700 ">
            Payment Requests
          </h2>
          <button className="text-blue-700 font-semibold text-sm cursor-pointer">
            Open Payments Page
          </button>
        </div>

        <div className="grid grid-cols-5 items-center py-3 px-5 uppercase text-xs bg-gray-50 font-bold text-gray-600">
          <p>Requested by</p>
          <p>purpose</p>
          <p>due date</p>
          <p>Amount</p>
          <p>Status</p>
        </div>
      </div>
    </div>
  );
};

export default Overview;
