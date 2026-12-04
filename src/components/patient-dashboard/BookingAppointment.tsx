import { useState } from "react";
import { BiLockAlt } from "react-icons/bi";
import { IoWarningOutline } from "react-icons/io5";

const BookingAppointment = () => {
  const [selected, setSelected] = useState("existing-consultation")
  return (
    <div className="w-250 mx-auto space-y-5 pb-20">
      <div className="w-full flex justify-between gap-5 items-start">

        {/* Existing Consultation */}
        <div className="w-full space-y-5">
          <div className="flex justify-center flex-col items-center">
            <div
              className={` ${selected === "existing-consultation" ? "bg-blue-700 border-blue-300 text-white" : "border-transparent bg-gray-300 text-gray-700"} w-10 h-10 rounded-full flex justify-center items-center border-4 `}
            >
              1
            </div>
            <h2
              className={`${selected === "existing-consultation" ? "text-blue-700" : "text-gray-600"}`}
            >
              Consultation Details
            </h2>
          </div>

          <div
            onClick={() => setSelected("existing-consultation")}
            className={`${selected === "existing-consultation" ? "border-blue-400" : "border-gray-50"} h-110 w-full flex flex-col bg-white rounded-2xl shadow p-5 border `}
          >
            <div className="grow">
              <div className="">
                <span className="bg-blue-700/10 text-blue-700 rounded-full px-2 font-semibold text-xs">
                  Option 1
                </span>
                <h2 className="text-lg font-semibold">
                  Use Existing Consultation
                </h2>
                <p className="text-gray-500 text-sm">
                  Selecte a pending consultation request to schedule an
                  appointment for it.
                </p>
              </div>

              <div className="mt-5">
                <h4 className="font-semibold text-gray-700">Pending Request</h4>
                <div className="border border-gray-500 rounded-md py-1 px-2">
                  <select name="" id="" className="w-full text-gray-700">
                    <option value="">Select a consultation...</option>
                  </select>
                </div>
              </div>
            </div>
            <button
              className="w-full border border-gray-500 rounded-md py-1 px-2 cursor-pointer"
              disabled
            >
              Continue with Selected
            </button>
          </div>

          <div className="h-auto w-full flex gap-3 items-start bg-white rounded-lg shadow p-3 border border-gray-50">
            <IoWarningOutline color="orange" size={20} className="w-20" />
            <div>
              <small className="font-semibold text-[16px] text-orange-400">
                Need urgent attention?
              </small>
              <p className="text-gray-400 text-sm">
                If this is a medical emergency, please visit the nearest
                hostiptal immediately. For urgent but non-life-treatening cases,
                check this "Is Emergency" box in the next step
              </p>
            </div>
          </div>
        </div>

        {/* New Consultation */}
        <div className="w-full space-y-5">
          <div className="flex justify-center flex-col items-center">
            <div
              className={` ${selected === "new-consultation" ? "bg-blue-700 border-blue-300 text-white" : "border-transparent bg-gray-300 text-gray-700"} w-10 h-10 rounded-full flex justify-center items-center border-4 `}
            >
              2
            </div>
            <h2
              className={`${selected === "new-consultation" ? "text-blue-700" : "text-gray-600"}`}
            >
              Schedule Appointement
            </h2>
          </div>

          <div
            onClick={() => setSelected("new-consultation")}
            className={`${selected === "new-consultation" ? "border-blue-400" : "border-gray-50"} h-110 w-full flex flex-col bg-white rounded-2xl shadow p-5 border `}
          >
            <div className="grow">
              <div className="">
                <span className="bg-blue-700/10 text-blue-700 rounded-full px-2 font-semibold text-xs">
                  Option 2 Recommended
                </span>
                <h2 className="text-lg font-semibold">
                  Start New Consultation
                </h2>
                <p className="text-gray-500 text-sm">
                  Describe your symptoms and create a new request for the
                  doctor.
                </p>
              </div>

              <form className="mt-5 space-y-5">
                <div>
                  <h4 className="font-semibold text-gray-700">
                    Consultation Type
                  </h4>
                  <div className="border border-gray-500 rounded-md py-1 px-2">
                    <select name="" id="" className="w-full text-gray-700">
                      <option value="">General</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <small className="font-semibold text-[16px] text-gray-700">
                    Medical Complaint / Symptoms
                  </small>
                  <textarea
                    name=""
                    id=""
                    placeholder="Please describe your symptoms, duration, and any other relevant details..."
                    className="resize-none h-36 rounded-lg border border-gray-400 p-3"
                  ></textarea>
                </div>
                <button
                  className="w-full bg-blue-700 text-white border border-gray-500 rounded-md py-1 px-2 cursor-pointer"
                  disabled
                >
                  Create & Continue
                </button>
              </form>
            </div>
          </div>

          <div className="h-auto w-full flex gap-3 items-start bg-white rounded-lg shadow p-3 border border-gray-50">
            <BiLockAlt color="gray" size={20} className="w-20" />
            <div>
              <small className="font-semibold text-[16px] text-gray-600">
                Data Privacy & Security
              </small>
              <p className="text-gray-400 text-sm">
                Your consultation notes are encrypted and strictly confidential.
                Only authorized medical personnel involved in your care can
                access them
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingAppointment;
