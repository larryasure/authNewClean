import {
  CircleQuestionMark,
  Clock,
  Headset,
  Mail,
  MapPin,
  Phone,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import MapComponent from "../Components/MapComponent";

export default function Contact() {
  const [phone, setPhone] = useState("");
  return (
    <>
      <div className="min-h-screen px-8 my-15 ">
        <div className="grid sm:grid-cols-2 grid-cols-1 p-4  bg-linear-to-r from-[#e0dffc] to-[#a19cff] rounded-lg">
          <div className="grid-cols-1 p-4 ">
            <div className="flex items-start gap-3 justify-center flex-col max-w-md ">
              <p className="shadow-md rounded-xl px-3 py-0.5 font-semibold bg-[#f3f3f3] text-[var(--brand)]">
                Contact Us
              </p>
              <h1 className="sm:text4xl text-3xl font-bold ">
                We're here to help
              </h1>
              <p className="text-sm text-gray-600 ">
                Need support or have a question? we are here to help. Email,
                Call, or complete the form to learn how Sloth can solve your
                problem
              </p>
            </div>
            <div className="flex items-start gap-3 mt-7 justify-center flex-col">
              <div className="flex items-center  gap-2">
                <div className="w-5 h-5 rounded-md flex justify-center items-center bg-white">
                  <Mail className="h-3 w-3  text-[var(--brand)] " />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  support@sloth.com
                </p>
              </div>

              <div className="flex items-center  gap-2">
                <div className="w-5 h-5 rounded-md flex justify-center items-center bg-white">
                  <Phone className="h-3 w-3  text-[var(--brand)] " />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  (+1) 782 5392 9301
                </p>
              </div>

              <div className="flex items-center  gap-2">
                <div className="w-5 h-5 rounded-md flex justify-center items-center bg-white">
                  <Clock className="h-3 w-3  text-[var(--brand)] " />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Monday to Friday, 9 AM - 5 PM(GMT)
                </p>
              </div>
            </div>
          </div>

          <div className="grid-cols-1 p-4 max-w-lg shadow-sm bg-white rounded-xl  ">
            <form
              action=""
              className="flex gap-4 flex-col bg-white rounded-lg shadow-md border border-gray-200 p-4 w-full"
            >
              <h1 className="text-2xl font-semibold ">Let's Talk </h1>

              <div className="flex items-center justify-between ">
                <label htmlFor="" className="flex flex-col gap-1 ">
                  <span className="text-gray-700 font-medium">First Name</span>
                  <input
                    type="text"
                    placeholder="First name"
                    className="active:outline-0 border border-gray-400 rounded-xl h-10 outline-0 py-4 px-3  placeholder:text-[13px] placeholder:font-medium"
                  />
                </label>

                <label htmlFor="" className="flex flex-col gap-1 ">
                  <span className="text-gray-700 font-medium">Last Name</span>
                  <input
                    type="text"
                    name="Last name"
                    placeholder="Last name"
                    className="active:outline-0 border border-gray-400 rounded-xl h-10 outline-0 py-4 px-3  placeholder:text-[13px] placeholder:font-medium"
                  />
                </label>
              </div>

              <label htmlFor="" className="flex flex-col gap-1 ">
                <span className="text-gray-700 font-medium">Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className="active:outline-0 border border-gray-400 rounded-xl h-10 outline-0 py-4 px-3  placeholder:text-[13px] placeholder:font-medium"
                />
              </label>

              <label htmlFor="" className="flex flex-col gap-1 ">
                <span className="text-gray-700 font-medium">Phone number</span>

                <PhoneInput
                  country={"ng"} // Nigeria default
                  value={phone}
                  onChange={setPhone}
                  inputClass="!w-full !h-10 !rounded-xl !border-gray-400"
                />
              </label>

              <label htmlFor="">
                <textarea
                  name="message"
                  placeholder="Enter your message"
                  id=""
                  className=" placeholder:text-[13px] placeholder:font-medium w-full active:outline-0 border border-gray-400 rounded-xl h-40 outline-0 py-4 px-3  "
                ></textarea>
              </label>

              <button className="text-white font-semibold text-sm  bg-[var(--brand)] px-5 py-2.5 rounded-xl ">
                Send message
              </button>
              <p className="text-center text-xs text-gray-500  ">
                By submiting this form, you agree to our{" "}
                <a className="underline" href="">
                  friendly policy.
                </a>
              </p>
            </form>
          </div>
        </div>

        <div className="grid max-w-5xl mx-auto grid-cols-1 sm:grid-cols-2 gap-10 bg-white rounded-xl my-15 p-5 ">
          <div className="grid-cols-1 max-w-xl border border-gray-100 rounded-xl">
            <MapComponent />
          </div>

          <div className="max-w-sm flex items-center ">
            <div className="grid-cols-1 flex flex-col gap-3  items-start max-w-xl ">
              <p className="shadow-sm rounded-xl px-3  py-0.5 font-semibold bg-[#f3f3f3] text-[var(--brand)]">
                Our Location
              </p>
              <h1 className="text-3xl font-semibold text-gray-900 ">
                Find Our Headquarter
              </h1>
              <p className="text-sm text-gray-600 ">
                Where ideas innovation. Come visit us at our Lagos headquaters,
                or connect with us online
              </p>
              <div className="flex items-center gap-3 ">
                <div className="justify-center items-center h-7 w-7 bg-white rounded-lg shadow-sm flex  ">
                  <MapPin className="h-4 w-4  " />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-bold ">Sloth Headquarters</p>
                  <p className="text-sm text-gray-600">
                    500 Market Square, Suite 1234
                  </p>
                  <p className="text-sm text-gray-600">Opebi, Lagos.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6  bg-linear-to-r max-w-6xl mx-auto to-[#e0dffc] from-[#a19cff] rounded-lg">
          <div className="flex flex-col gap-2 items-start max-w-md">
            <p className="shadow-md rounded-xl bg-white text-[var(--brand)] px-2.5 py-0.5 font-semibold text-sm">
              Contact
            </p>

            <h3 className="text-2xl font-bold text-gray-800 ">
              We're here to help
            </h3>

            <p className="text-sm text-gray-600 ">
              Explore more Options and find what you're looking for, From help
              center, customer support and sales.
            </p>
          </div>

          <div className="grid sm:grid-cols-4 gap-3 max-w-6xl mt-15">
            <div className="grid-cols-1 flex flex-col gap-3 items-start bg-white rounded-md p-4 ">
              <div className="bg-white h-7 w-7 shadow-md flex justify-center items-center rounded-sm border border-gray-200 ">
                <CircleQuestionMark className="text-[var(--brand)]" />
              </div>
              <p className="font-bold text-gray-800 ">Help Center </p>
              <p className="text-gray-600  text-sm">
                Our help Center is a great resource for finding quick answers
              </p>
              <button className="text-white bg-[var(--brand)] px-3 py-1.5 rounded-lg ">
                Learn More
              </button>
            </div>

                <div className="grid-cols-1 flex flex-col gap-3 items-start bg-white rounded-md p-4 ">
              <div className="bg-white h-7 w-7 shadow-md flex justify-center items-center rounded-sm border border-gray-200 ">
                <CircleQuestionMark className="text-[var(--brand)]" />
              </div>
              <p className="font-bold text-gray-800 ">Sales</p>
              <p className="text-gray-600  text-sm">
                Our help Center is a great resource for finding quick answers
              </p>
              <button className="text-white bg-[var(--brand)] px-3 py-1.5 rounded-lg ">
                Learn More
              </button>
            </div>

            <div className="grid-cols-1 flex flex-col gap-3 items-start bg-white rounded-md p-4 ">
              <div className="bg-white h-7 w-7 shadow-md flex justify-center items-center rounded-sm border border-gray-200 ">
                <Headset className="text-[var(--brand)]" />
              </div>
              <p className="font-bold text-gray-800 ">Customer support </p>
              <p className="text-gray-600  text-sm">
                Submit a request to get help from otur friendly support team
              </p>
              <button className="text-white bg-[var(--brand)] px-3 py-1.5 rounded-lg ">
                Learn More
              </button>
            </div>

            <div className="grid-cols-1 flex flex-col gap-3 items-start bg-white rounded-md p-4 ">
              <div className="bg-white h-7 w-7 shadow-md flex justify-center items-center rounded-sm border border-gray-200 ">
                <UsersRound className="text-[var(--brand)]" />
              </div>
              <p className="font-bold text-gray-800 ">Sales </p>
              <p className="text-gray-600  text-sm">
                Contact Our sales team to discuss how Sloth can help you and
                your busisness
              </p>
              <button className="text-white bg-[var(--brand)] px-3 py-1.5 rounded-lg ">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
