import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,

  UserRound,
  ShieldCheck,
  Plug,
  Bell,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const Settings = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("account");
  const [notifications, setNotifications] = useState({ messages: true, tenderUpdates: true, recommendations: false });

const profilePath =
    user?.role === "writer" ? "/writer-profile" : "/dashboard";

  const tabs = [
    { id: "account", label: "Account", icon: UserRound },
    { id: "security", label: "Security", icon: ShieldCheck },
    { id: "integrations", label: "Connected Accounts", icon: Plug },
    { id: "notifications", label: "Notification Preferences", icon: Bell },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to={profilePath}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={17} />
        Back
      </Link>

      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          Account
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Settings</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your GovTender account, security, and preferences.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === id
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </div>

      {activeTab === "account" && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-xl font-bold text-blue-700">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {user?.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{user?.email}</p>
              <span className="mt-2 inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-700">
                <CheckCircle2 size={13} className="mr-1" />
                {user?.role} account
              </span>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Role
              </p>
              <p className="mt-2 font-semibold capitalize text-slate-900">
                {user?.role}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Profile
              </p>
              <p className="mt-2 font-semibold text-slate-900">
                {user?.role === "writer"
                  ? "Bid Writer Profile"
                  : "Contractor Workspace"}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={profilePath}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              <UserRound size={17} />
              {user?.role === "writer" ? "Edit Profile" : "Open Dashboard"}
            </Link>
          </div>
        </section>
      )}

      {activeTab === "security" && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <LockKeyhole size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Account Security
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Keep your account secure. Password recovery is not configured
                yet, so no recovery email can currently be sent.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-900">
              Password recovery unavailable
            </p>
            <p className="mt-1 text-sm text-amber-800">
              Contact your workspace administrator if you need help accessing
              your account.
            </p>
          </div>

          <Link
            to="/forgot-password"
            className="mt-5 inline-flex rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            View password recovery
          </Link>
        </section>
      )}

      {activeTab === "integrations" && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
              <Plug size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Connected Accounts
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Manage external services connected to your GovTender account.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <Plug className="mx-auto text-slate-400" size={32} />
            <h3 className="mt-3 font-semibold text-slate-800">
              No connected accounts
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              External account integrations are not available yet.
            </p>
            <span className="mt-4 inline-flex rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
              Coming soon
            </span>
          </div>
        </section>
      )}
      {activeTab === "notifications" && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Bell size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Notification Preferences
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Choose which notifications you want to see.
              </p>
            </div>
          </div>

          <p className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            These settings are temporary and only last for this page session.
            They are not saved to your account.
          </p>

          <div className="mt-6 space-y-4">
            {[
              { key: "messages", label: "New messages" },
              { key: "tenderUpdates", label: "Tender updates" },
              { key: "recommendations", label: "Writer recommendations" },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <span className="font-medium text-slate-800">{item.label}</span>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={(event) =>
                    setNotifications((current) => ({
                      ...current,
                      [item.key]: event.target.checked,
                    }))
                  }
                  className="h-5 w-5 accent-blue-600"
                />
              </label>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Settings;


