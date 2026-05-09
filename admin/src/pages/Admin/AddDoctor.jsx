import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";
import axios from "axios";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 year");
  const [fee, setFee] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("General Physician");
  const [degree, setDegree] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");

  const { backendUrl, aToken } = useContext(AdminContext); // corrected token name

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!docImg) {
      toast.error("Image not selected");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("experience", experience);
      formData.append("fee", Number(fee));
      formData.append("about", about);
      formData.append("specialty", speciality); // ✅ corrected spelling
      formData.append("degree", degree);
      formData.append(
        "address",
        JSON.stringify({ line1: address1, line2: address2 })
      );

      // Debug log
      formData.forEach((value, key) => {
        console.log(`${key}: ${value}`);
      });

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            aToken, // ✅ correct header
          },
        }
      );

      if (data.success) {
        toast.success(data.message);
        setDocImg(false);
        setName("");
        setEmail("");
        setPassword("");
        setFee("");
        setAbout("");
        setDegree("");
        setAddress1("");
        setAddress2("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
      console.error(error);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5">
      <p className="mb-3 text-lg font-medium">Add Doctor</p>
      <div className="bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll">
        <div className="flex items-center gap-4 mb-8 text-gray-500">
          <label htmlFor="doc-img">
            <img
              className="w-16 h-16 object-cover bg-gray-100 rounded-full cursor-pointer"
              src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
              alt="Upload Doctor"
            />
          </label>
          <input
            onChange={(e) => setDocImg(e.target.files[0])}
            type="file"
            id="doc-img"
            hidden
          />
          <p>
            Upload doctor <br /> picture
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          {/* Left Column */}
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <InputField
              label="Doctor Name"
              value={name}
              setValue={setName}
              placeholder="Name"
            />
            <InputField
              label="Doctor Email"
              value={email}
              setValue={setEmail}
              placeholder="Email"
              type="email"
            />
            <InputField
              label="Doctor Password"
              value={password}
              setValue={setPassword}
              placeholder="Password"
              type="password"
            />
            <SelectField
              label="Experience"
              value={experience}
              setValue={setExperience}
              options={[...Array(10)].map((_, i) => `${i + 1} year`)}
            />
            <InputField
              label="Fee"
              value={fee}
              setValue={setFee}
              placeholder="Fee"
              type="number"
            />
          </div>

          {/* Right Column */}
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <SelectField
              label="Speciality"
              value={speciality}
              setValue={setSpeciality}
              options={[
                "General Physician",
                "Gynecologist",
                "Dermatologist",
                "Pediatricians",
                "Neurologist",
                "Gastroenterologist",
              ]}
            />
            <InputField
              label="Education"
              value={degree}
              setValue={setDegree}
              placeholder="Education"
            />
            <InputField
              label="Address Line 1"
              value={address1}
              setValue={setAddress1}
              placeholder="Address 1"
            />
            <InputField
              label="Address Line 2"
              value={address2}
              setValue={setAddress2}
              placeholder="Address 2"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-2 block">About Doctor</label>
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            rows={5}
            placeholder="Write about doctor"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-[#6271FF] px-10 py-3 mt-6 text-white rounded-full hover:bg-[#4f5dd1]"
        >
          Add Doctor
        </button>
      </div>
    </form>
  );
};

const InputField = ({ label, value, setValue, type = "text", placeholder }) => (
  <div className="flex flex-col gap-1">
    <label>{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      className="border rounded px-3 py-2"
      required
    />
  </div>
);

const SelectField = ({ label, value, setValue, options }) => (
  <div className="flex flex-col gap-1">
    <label>{label}</label>
    <select
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="border rounded px-3 py-2"
    >
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

export default AddDoctor;
