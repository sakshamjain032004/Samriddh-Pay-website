import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth, formatApiError } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, ArrowRight, FlaskConical } from "lucide-react";

function PasswordField({ id, value, onChange, testid, placeholder = "Password", isFarmer }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input
        id={id}
        type={show ? "text" : "password"}
        required
        value={value}
        onChange={onChange}
        className={`h-13 sm:h-14 rounded-xl text-base px-4 pr-11 border-slate-200 transition-all focus:ring-2 ${
          isFarmer
            ? "focus:border-emerald-500 focus:ring-emerald-500/20"
            : "focus:border-indigo-500 focus:ring-indigo-500/20"
        }`}
        placeholder={placeholder}
        data-testid={testid}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
        aria-label="Toggle password"
      >
        {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
      </button>
    </div>
  );
}

export function LoginForm({ role }) {
  const isFarmer = role === "farmer";
  const navigate = useNavigate();
  const { login, startDemo } = useAuth();
  const { lang } = useLanguage();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const isHindi = lang === "hi";

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ identifier, password, role });
      toast.success(isHindi ? "सफलतापूर्वक लॉगिन हो गया!" : "Welcome back!");
      navigate(`/${role}/dashboard`);
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || (isHindi ? "लॉगिन विफल रहा" : "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  const goDemo = () => { startDemo(role); navigate(`/${role}/dashboard`); };

  return (
    <div>
      {/* Role-Specific Heading & Subheading */}
      <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
        {isFarmer
          ? isHindi
            ? "वापसी पर स्वागत है, किसान 🌱"
            : "Welcome back, Farmer 🌱"
          : isHindi
          ? "वापसी पर स्वागत है, मर्चेंट 🏪"
          : "Welcome back, Merchant 🏪"}
      </h1>
      <p className="mt-2 text-sm sm:text-base text-slate-500 leading-normal">
        {isFarmer
          ? isHindi
            ? "अपने समृद्ध पे अकाउंट में प्रवेश करें और अपनी किसान यात्रा प्रबंधित करें।"
            : "Access your Samriddh Pay account and manage your farm journey."
          : isHindi
          ? "अपने समृद्ध पे अकाउंट में प्रवेश करें और अपना बिज़नेस वर्कस्पेस प्रबंधित करें।"
          : "Access your Samriddh Pay account and manage your business workspace."}
      </p>

      {/* Main Authentication Form */}
      <form onSubmit={submit} className="mt-7 space-y-4 sm:space-y-4.5" data-testid={`${role}-login-form`}>
        <div>
          <Label htmlFor="ident" className="text-xs sm:text-sm font-semibold text-slate-700">
            {isFarmer
              ? isHindi
                ? "मोबाइल नंबर"
                : "Mobile Number"
              : isHindi
              ? "मोबाइल नंबर या ईमेल"
              : "Mobile Number / Email"}
          </Label>
          <Input
            id="ident"
            required
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className={`mt-1.5 h-13 sm:h-14 rounded-xl text-base px-4 border-slate-200 transition-all focus:ring-2 ${
              isFarmer
                ? "focus:border-emerald-500 focus:ring-emerald-500/20"
                : "focus:border-indigo-500 focus:ring-indigo-500/20"
            }`}
            placeholder={
              isFarmer
                ? isHindi
                  ? "+91 मोबाइल नंबर"
                  : "+91 Mobile Number"
                : isHindi
                ? "ईमेल या मोबाइल नंबर"
                : "Email or Mobile Number"
            }
            data-testid={`${role}-login-identifier`}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="pwd" className="text-xs sm:text-sm font-semibold text-slate-700">
              {isHindi ? "पासवर्ड" : "Password"}
            </Label>
            <Link
              to="/forgot-password"
              className={`text-xs font-semibold hover:underline ${
                isFarmer ? "text-emerald-700" : "text-indigo-700"
              }`}
              data-testid={`${role}-forgot-link`}
            >
              {isHindi ? "पासवर्ड भूल गए?" : "Forgot Password?"}
            </Link>
          </div>
          <div className="mt-1.5">
            <PasswordField
              id="pwd"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              testid={`${role}-login-password`}
              placeholder={isHindi ? "पासवर्ड दर्ज करें" : "Enter Password"}
              isFarmer={isFarmer}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 pt-0.5">
          <Checkbox id="remember" data-testid={`${role}-remember`} className="rounded-md" />
          <Label htmlFor="remember" className="text-xs sm:text-sm font-medium text-slate-600 cursor-pointer">
            {isHindi ? "मुझे याद रखें" : "Remember me"}
          </Label>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className={`group/btn w-full h-13 sm:h-14 rounded-xl font-semibold text-base text-white shadow-sm hover:shadow-md cursor-pointer active:scale-[0.99] transition-all flex items-center justify-center gap-2 focus:ring-2 focus:ring-offset-2 ${
            isFarmer
              ? "bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 hover:shadow-emerald-600/20"
              : "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500 hover:shadow-indigo-600/20"
          }`}
          data-testid={`${role}-login-submit`}
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <span>{isHindi ? "लॉगिन →" : "Login →"}</span>
            </>
          )}
        </Button>
      </form>

      {/* Account Creation Link */}
      <div className="mt-5 text-center text-xs sm:text-sm text-slate-600">
        {isFarmer ? (
          <>
            {isHindi ? "समृद्ध पे पर नए हैं? " : "New to Samriddh Pay? "}
            <Link
              to="/farmer/register"
              className="font-bold text-emerald-700 hover:underline"
              data-testid={`${role}-create-account`}
            >
              {isHindi ? "किसान अकाउंट बनाएं" : "Create Farmer Account"}
            </Link>
          </>
        ) : (
          <>
            {isHindi ? "समृद्ध पे पर नए हैं? " : "New to Samriddh Pay? "}
            <Link
              to="/merchant/register"
              className="font-bold text-indigo-700 hover:underline"
              data-testid={`${role}-create-account`}
            >
              {isHindi ? "मर्चेंट अकाउंट बनाएं" : "Create Merchant Account"}
            </Link>
          </>
        )}
      </div>

      {/* Secondary Demo Experience Button */}
      <button
        onClick={goDemo}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200/90 bg-amber-50/80 py-3 px-4 text-xs sm:text-sm font-semibold text-amber-900 transition-all hover:bg-amber-100 hover:border-amber-300"
        data-testid={`${role}-explore-demo`}
      >
        <FlaskConical className="h-4 w-4 text-amber-700" />
        <span>
          {isFarmer
            ? isHindi
              ? "किसान डेमो देखें"
              : "Explore Farmer Demo"
            : isHindi
            ? "मर्चेंट डेमो देखें"
            : "Explore Merchant Demo"}
        </span>
      </button>

      {/* Cross-Role Switching */}
      <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs sm:text-sm text-slate-500">
        {isFarmer ? (
          <span>
            {isHindi ? "क्या आप एक मर्चेंट हैं? " : "Are you a merchant? "}
            <Link
              to="/merchant/login"
              className="font-bold text-slate-800 hover:text-indigo-600 transition-colors inline-flex items-center gap-0.5"
              data-testid={`${role}-switch-role`}
            >
              <span>{isHindi ? "मर्चेंट के रूप में लॉगिन करें →" : "Login as Merchant →"}</span>
            </Link>
          </span>
        ) : (
          <span>
            {isHindi ? "क्या आप एक किसान हैं? " : "Are you a farmer? "}
            <Link
              to="/farmer/login"
              className="font-bold text-slate-800 hover:text-emerald-700 transition-colors inline-flex items-center gap-0.5"
              data-testid={`${role}-switch-role`}
            >
              <span>{isHindi ? "किसान के रूप में लॉगिन करें →" : "Login as Farmer →"}</span>
            </Link>
          </span>
        )}
      </div>

      {/* Demo Credentials Box */}
      <div className="mt-3.5 rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center text-[11px] text-slate-500">
        <span className="font-semibold text-slate-600">
          {isHindi ? "डेमो लॉगिन: " : "Demo login: "}
        </span>
        <span className="font-mono text-slate-700 font-medium">
          {isFarmer ? "9000000001 / Farmer@123" : "9000000002 / Merchant@123"}
        </span>
      </div>
    </div>
  );
}

export function RegisterForm({ role }) {
  const isFarmer = role === "farmer";
  const navigate = useNavigate();
  const { register } = useAuth();
  const { lang } = useLanguage();
  const [form, setForm] = useState({ name: "", mobile: "", email: "", business_name: "", password: "" });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const isHindi = lang === "hi";

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ ...form, role });
      toast.success(isHindi ? "खाता सफलतापूर्वक बन गया!" : "Account created!");
      navigate(`/${role}/dashboard`);
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || (isHindi ? "रजिस्ट्रेशन विफल रहा" : "Registration failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
        {isHindi
          ? `नया ${isFarmer ? "किसान" : "मर्चेंट"} खाता बनाएं`
          : `Create ${isFarmer ? "Farmer" : "Merchant"} Account`}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {isHindi
          ? "समृद्ध पे से जुड़ें और आसान डिजिटल क्रेडिट व भुगतान का लाभ उठाएं।"
          : "Join Samriddh Pay and start managing your payments."}
      </p>

      <form onSubmit={submit} className="mt-7 space-y-4" data-testid={`${role}-register-form`}>
        <div>
          <Label htmlFor="r-name">
            {isHindi ? (isFarmer ? "पूरा नाम" : "दुकानदार / प्रोपराइटर का नाम") : (isFarmer ? "Full Name" : "Owner Name")}
          </Label>
          <Input
            id="r-name"
            required
            value={form.name}
            onChange={set("name")}
            className="mt-1.5"
            placeholder={isHindi ? "अपना पूरा नाम लिखें" : "Your name"}
            data-testid={`${role}-register-name`}
          />
        </div>
        {!isFarmer && (
          <div>
            <Label htmlFor="r-biz">{isHindi ? "दुकान / व्यवसाय का नाम" : "Business Name"}</Label>
            <Input
              id="r-biz"
              required
              value={form.business_name}
              onChange={set("business_name")}
              className="mt-1.5"
              placeholder={isHindi ? "दुकान या फर्म का नाम" : "Business / Store name"}
              data-testid={`${role}-register-business`}
            />
          </div>
        )}
        <div>
          <Label htmlFor="r-mobile">{isHindi ? "मोबाइल नंबर" : "Mobile Number"}</Label>
          <Input
            id="r-mobile"
            required
            value={form.mobile}
            onChange={set("mobile")}
            className="mt-1.5"
            placeholder={isHindi ? "10 अंकों का मोबाइल नंबर" : "10-digit mobile number"}
            data-testid={`${role}-register-mobile`}
          />
        </div>
        <div>
          <Label htmlFor="r-email">
            {isHindi ? "ईमेल पता" : "Email"}{" "}
            {isFarmer && <span className="text-slate-400">({isHindi ? "वैकल्पिक" : "optional"})</span>}
          </Label>
          <Input
            id="r-email"
            type="email"
            required={!isFarmer}
            value={form.email}
            onChange={set("email")}
            className="mt-1.5"
            placeholder="you@example.com"
            data-testid={`${role}-register-email`}
          />
        </div>
        <div>
          <Label htmlFor="r-pwd">{isHindi ? "पासवर्ड" : "Password"}</Label>
          <Input
            id="r-pwd"
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={set("password")}
            className="mt-1.5"
            placeholder={isHindi ? "कम से कम 6 अक्षर" : "At least 6 characters"}
            data-testid={`${role}-register-password`}
          />
        </div>
        <Button
          type="submit"
          disabled={loading}
          className={`w-full text-white cursor-pointer active:scale-95 transition-all ${
            isFarmer ? "bg-green-600 hover:bg-green-700" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
          data-testid={`${role}-register-submit`}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (isHindi ? "खाता बनाएं" : "Create Account")}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        {isHindi ? "पहले से खाता है?" : "Already have an account?"}{" "}
        <Link to={`/${role}/login`} className={`font-semibold ${isFarmer ? "text-green-600" : "text-indigo-600"} hover:underline`} data-testid={`${role}-goto-login`}>
          {isHindi ? "लॉगिन करें" : "Login"}
        </Link>
      </p>
    </div>
  );
}

export function ForgotForm() {
  const [ident, setIdent] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    toast.success("If an account exists, recovery instructions have been sent.");
  };
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Reset your password</h1>
      <p className="mt-2 text-sm text-slate-500">Enter your registered mobile number or email and we'll help you recover access.</p>
      {sent ? (
        <div className="mt-7 rounded-2xl border border-green-200 bg-green-50 p-5 text-center" data-testid="forgot-success">
          <p className="text-sm font-medium text-green-800">Recovery instructions sent.</p>
          <p className="mt-1 text-xs text-green-700">Please check your messages. This is a demo flow.</p>
          <Link to="/login" className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:underline">← Back to Login</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-7 space-y-4" data-testid="forgot-form">
          <div>
            <Label htmlFor="f-ident">Mobile / Email</Label>
            <Input id="f-ident" required value={ident} onChange={(e) => setIdent(e.target.value)} className="mt-1.5" placeholder="Registered mobile or email" data-testid="forgot-identifier" />
          </div>
          <Button type="submit" className="w-full bg-indigo-600 text-white hover:bg-indigo-700" data-testid="forgot-submit">Send Recovery Link</Button>
          <Link to="/login" className="block text-center text-sm font-medium text-slate-500 hover:text-indigo-600">← Back to Login</Link>
        </form>
      )}
    </div>
  );
}
