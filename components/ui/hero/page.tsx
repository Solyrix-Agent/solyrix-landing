export default function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-screen-xl mx-auto px-4 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT: Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-blue-900 mb-4 leading-tight">
            Meet the Future of Autonomous Communication Systems.
          </h1>
          <p className="text-blue-700 text-base sm:text-lg md:text-xl font-light mb-8">
            Revolutionize banking and financial services with autonomous AI
            Agents that deliver unmatched precision in customer engagement and
            operational efficiency.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a
              href="https://calendar.app.google/KjgKDKY4gxv91uwg9"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white rounded-lg bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-200"
            >
              Request Demo
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-blue-900 border border-blue-200 rounded-lg hover:bg-blue-100 focus:ring-4 focus:outline-none focus:ring-blue-200"
            >
              Speak to Sales
            </a>
          </div>
        </div>

        {/* RIGHT: Analytics Card */}
        <div className="lg:col-span-5 w-full mt-10 lg:mt-0">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-w-full md:max-w-2xl mx-auto">
            {/* HEADER */}
            <div className="bg-gray-50 border-b border-gray-200 py-3 px-4 text-center md:text-left">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 mb-2">
                <h3 className="text-base md:text-lg font-semibold text-gray-800">
                  Voice AI Agent Analytics
                </h3>
                <div className="flex items-center gap-2">
                  <div className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    Monitor
                  </div>
                  <div className="text-xs text-gray-500 hidden sm:block">
                    08-10-2025 → 04-12-2025
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Create and manage voice AI campaigns
              </p>
            </div>

            {/* BODY */}
            <div className="p-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  {
                    label: "Total Calls",
                    value: "20450",
                    color: "bg-blue-500",
                  },
                  {
                    label: "Connection",
                    value: "78.50%",
                    color: "bg-pink-500/70",
                  },
                  {
                    label: "Avg. Duration",
                    value: "4m 20s",
                    color: "bg-green-500/70",
                  },
                  {
                    label: "Conversion",
                    value: "45.92%",
                    color: "bg-purple-500/70",
                  },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="flex flex-col sm:flex-row items-center justify-center mb-1 gap-1">
                      <div className="text-xs text-gray-500">{stat.label}</div>
                      <div className={`w-3 h-3 ${stat.color} rounded-sm`}></div>
                    </div>
                    <div className="text-base md:text-lg font-bold text-gray-900">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">
                    Call Volume Trends
                  </h4>
                  <div className="h-24 flex items-end justify-between space-x-1 overflow-x-auto">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                      (day, i) => {
                        const heights = [30, 44, 36, 50, 40, 56, 48];
                        return (
                          <div
                            key={day}
                            className="flex flex-col items-center flex-1 min-w-[25px]"
                          >
                            <div
                              className="bg-blue-500 w-3 sm:w-4 rounded-t-sm"
                              style={{ height: `${heights[i]}px` }}
                            ></div>
                            <div className="text-[10px] sm:text-xs text-gray-400 mt-1">
                              {day}
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="text-center">
                  <h4 className="text-xs font-medium text-gray-700 mb-2">
                    Call Disposition
                  </h4>
                  <div className="flex justify-center items-center h-24">
                    <div className="relative w-20 h-20">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-blue-600"></div>
                      <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center">
                        <div>
                          <div className="text-xs font-bold text-black">
                            20450
                          </div>
                          <div className="text-xs text-gray-500">
                            Total Calls
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TABLE */}
              <div className="overflow-x-auto">
                <h4 className="text-xs font-medium text-gray-700 mb-2">
                  Recent Interactions
                </h4>
                <div className="text-xs min-w-[500px]">
                  <div className="grid grid-cols-6 gap-2 py-1 border-b border-gray-100 font-medium text-gray-600">
                    <div>ID</div>
                    <div>Customer</div>
                    <div>Direction</div>
                    <div>Duration</div>
                    <div>Status</div>
                    <div>Time</div>
                  </div>
                  {[
                    [
                      "INT001",
                      "Aryan ",
                      "Outbound",
                      "3m 15s",
                      "Connected",
                      "09:30 AM",
                      "green",
                    ],
                    [
                      "INT002",
                      "Priya ",
                      "Outbound",
                      "5m 45s",
                      "Failed",
                      "11:15 AM",
                      "red",
                    ],
                    [
                      "INT003",
                      "Divya ",
                      "Outbound",
                      "2m 30s",
                      "Connected",
                      "01:45 PM",
                      "green",
                    ],
                  ].map(([id, name, dir, dur, status, time, color]) => (
                    <div
                      key={id}
                      className="grid grid-cols-6 gap-2 py-1 text-gray-600"
                    >
                      <div className="text-blue-600">{id}</div>
                      <div>{name}</div>
                      <div>
                        <span className="bg-blue-100 text-blue-700 px-1 rounded-sm text-xs">
                          {dir}
                        </span>
                      </div>
                      <div>{dur}</div>
                      <div>
                        <span
                          className={`px-1 rounded-sm text-xs bg-${color}-100 text-${color}-700`}
                        >
                          {status}
                        </span>
                      </div>
                      <div className="text-gray-500">{time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="bg-gray-50 px-4 py-2 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-2">
              <div className="text-xs text-gray-500 text-center sm:text-left">
                Powered by Solyrix
              </div>
              {/* <div className="text-xs text-[#037ffc] cursor-pointer hover:underline text-center sm:text-right">
                View full analytics
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
