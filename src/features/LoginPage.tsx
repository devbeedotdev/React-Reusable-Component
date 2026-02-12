import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BookIcon from "../assets/BookIcon";
import EmailIcon from "../assets/EmailIcon";
import LinkedInIcon from "../assets/LinkedInIcon";
import PasswordIcon from "../assets/PasswordIcon";
import ProfileIcon from "../assets/ProfileIcon";
import AssetImage from "../components/AssetImage";
import Column from "../components/Column";
import Divider from "../components/Divider";
import ElevatedButton from "../components/ElevatedButton";
import OutlinedButton from "../components/OutlinedButton";
import Row from "../components/Row";
import Spacer from "../components/Spacer";
import Stack from "../components/Stack";
import StackItem from "../components/StackItem";
import CustomText from "../components/Text";
import TextForm from "../components/TextFormField";
import { login } from "./auth_service";

export default function LoginPage() {
  const navigate = useNavigate();

  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [selectedRole, setSelectedRole] = useState<"mentee" | "mentor">(
    "mentee",
  );

  useEffect(() => {
    setEmail("eve.holt@reqres.in");
  }, [email]);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login(email, password);
      console.log("Token:", data.token);
      navigate("/signup");
    } catch (error) {
      setError("Invalid credentials ");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex min-h-screen">
      {/* Left Side */}

      <div
        className="relative  overflow-hidden  w-full md:w-3/5 flex flex-col items-center p-6 md:p-14
    pt-10 md:pt-40  "
      >
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none z-0"
          style={{
            backgroundImage: "url(/src/assets/images/first.png)",
            opacity: 0.05,
          }}
        />
        <div
          className="   block md:hidden
  "
        >
          <AssetImage
            src="../src/assets/images/first.png" // imported local image
            alt="Profile"
            height={100}
          />
        </div>
        <span className="font-bold text-2xl text-[#1F144D]">Sign Up</span>
        <Spacer height={5} />
        <span className="text-[#1F144DB2]">
          Already have an account yet? <span className="underline">Log in</span>
        </span>
        <Spacer height={30} />

        <div className="border border-[#1F144D0F] rounded-2xl py-1 px-2  text-[#1F144D99] h-10 ">
          <Row className="items-center">
            <div
              onClick={() => setSelectedRole("mentee")}
              className={`flex items-center cursor-pointer rounded-2xl py-1 px-3 h-7.5 ${
                selectedRole === "mentee"
                  ? "bg-blue-700 text-white"
                  : "bg-transparent"
              }`}
            >
              <ProfileIcon /> <Spacer width={3} /> <span> As a mentee</span>
            </div>

            <Spacer width={8} />

            <div
              onClick={() => setSelectedRole("mentor")}
              className={`flex items-center cursor-pointer rounded-2xl py-1 px-3 border h-7.5 ${
                selectedRole === "mentor"
                  ? "bg-blue-700 text-white border-blue-700"
                  : "bg-transparent border-transparent text-[#1F144D99]"
              }`}
            >
              <Row className="items-center">
                <BookIcon />
                <Spacer width={5} />
                <CustomText>As a mentor </CustomText>
              </Row>
            </div>
          </Row>
        </div>
        <Spacer height={40} />
        <Row className="w-full">
          <TextForm
            label="FirstName"
            labelClassName="text-[#1F144D99] text-xs "
            value={fName}
            className="w-full"
            onChange={setFName}
            inputClassName="rounded-xl border-[##1F144D0F] h-[36px] w-full"
            placeholder="Clifford"
          />
          <Spacer width={20} />
          <TextForm
            label="Last Name"
            className="w-full"
            labelClassName="text-[#1F144D99] text-xs"
            value={lName}
            onChange={setLName}
            inputClassName="rounded-xl border-[##1F144D0F] h-[36px] w-full"
            placeholder="Elaga"
          />
        </Row>
        <Spacer height={20} />

        <TextForm
          label="Email Address"
          labelClassName="text-[#1F144D99] text-xs"
          value={email}
          className="w-full"
          onChange={setEmail}
          inputClassName="rounded-xl border-[#1F144D0F] h-[36px] w-full"
          placeholder="clifford@example.com"
          prefixIcon={<EmailIcon />}
        />

        <Spacer height={20} />

        <TextForm
          label="Password"
          labelClassName="text-[#1F144D99] text-xs"
          value={password}
          className="w-full"
          onChange={setPassword}
          inputClassName="rounded-xl border-[#1F144D0F] h-[36px] w-full"
          placeholder="*********"
          prefixIcon={<PasswordIcon />}
        />

        <Spacer height={30} />

        <ElevatedButton
          disabled={loading}
          className="w-full"
          onClick={(e) => signIn(e)}
        >
          {loading ? "Loading..." : "Continue"}
        </ElevatedButton>
        <Spacer height={20} />
        <Row className="w-full">
          <Divider /> <Spacer width={20} /> <CustomText> Or</CustomText>
          <Spacer width={20} />
          <Divider />
        </Row>
        <Spacer height={20} />
        <OutlinedButton
          prefixIcon={<LinkedInIcon />}
          onClick={() => alert("nothing")}
        >
          Continue with LinkedIn
        </OutlinedButton>
        <Spacer height={25} />
        <CustomText className="text-[12px]">
          By clicking on “Continue” you agree to our Terms Of Use and you are 18
          years or over.
        </CustomText>
      </div>

      {/* RightSide */}
      <div className="hidden md:flex w-4/5 bg-[#3731030d] items-center justify-center">
       

        <Column className="flex items-center ">
          <AssetImage
            src="../src/assets/images/first.png" // imported local image
            alt="Profile"
            scale={0.7}
          />
        </Column>
      </div>
    </div>
  );
}
