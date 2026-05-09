import { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const DoctorDashboard = () => {
  const {
    dtoken,
    dashData,
    getDashData,
    cancelAppointment,
    completeAppointment,
  } = useContext(DoctorContext);
  const { currency, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dtoken) {
      getDashData(); // Initial call

      const interval = setInterval(() => {
        getDashData(); // Polling every 10 seconds
      }, 10000);

      return () => clearInterval(interval); // Cleanup on unmount
    }
  }, [dtoken]);

  return (
    dashData && (
      <div className="m-5">
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center bg-white p-4 min-w-[13rem] rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-transform">
            <img className="w-14" src={assets.earning_icon} alt="" />
            <div className="ml-4">
              <p className="text-xl font-semibold text-gray-600">
                {currency}
                {dashData.earnings}
              </p>
              <p className="text-gray-400">Earnings</p>
            </div>
          </div>

          <div className="flex items-center bg-white p-4 min-w-[13rem] rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-transform">
            <img className="w-14" src={assets.appointments_icon} alt="" />
            <div className="ml-4">
              <p className="text-xl font-semibold text-gray-600">
                {dashData.appointments}
              </p>
              <p className="text-gray-400">Appointments</p>
            </div>
          </div>

          <div className="flex items-center bg-white p-4 min-w-[13rem] rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-transform">
            <img className="w-14" src={assets.patients_icon} alt="" />
            <div className="ml-4">
              <p className="text-xl font-semibold text-gray-600">
                {dashData.patients}
              </p>
              <p className="text-gray-400">Patients</p>
            </div>
          </div>
        </div>

        <div className="bg-white mt-10 rounded border border-gray-100">
          <div className="flex items-center gap-2.5 px-4 py-4 rounded-t border-b border-gray-100">
            <img src={assets.list_icon} alt="" />
            <p className="font-semibold">Latest Bookings</p>
          </div>

          <div className="pt-4">
            {dashData.latestAppointments.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-6 py-3 hover:bg-gray-100"
              >
                <img
                  className="w-10 rounded-full "
                  src={item.userData.image}
                  alt=""
                />
                <div className="flex-1 text-sm">
                  <p className="text-gray-800 font-medium">
                    {item.userData.name}
                  </p>
                  <p className="text-gray-600 ">
                    {slotDateFormat(item.slotDate)}
                  </p>
                </div>
                {item.cancelled ? (
                  <p className="text-red-500 font-semibold">Cancelled</p>
                ) : item.isCompleted ? (
                  <p className="text-green-600 font-semibold">Completed</p>
                ) : (
                  <div className="flex">
                    <img
                      onClick={() => cancelAppointment(item._id)}
                      className="w-10 cursor-pointer"
                      src={assets.cancel_icon}
                      alt="Cancel"
                    />
                    <img
                      onClick={() => completeAppointment(item._id)}
                      className="w-10 cursor-pointer"
                      src={assets.tick_icon}
                      alt="Complete"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
};

export default DoctorDashboard;
