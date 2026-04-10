import React from "react";
import { Mail, Send } from "lucide-react";
import { teamMembers } from "../data/teamMembers";

const TeamIdentitySection = ({
  eyebrow = "About Us",
  title = "Meet our team",
  description = "The people behind the platform and the experience we are building.",
  compact = false,
}) => {
  const handleEmailSubmit = (event, member) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const senderEmail = formData.get("senderEmail");
    const message = formData.get("message");
    const subject = `Message from JobPortal About page for ${member.name}`;
    const body = [
      `Hello ${member.name},`,
      "",
      message,
      "",
      senderEmail ? `Reply to: ${senderEmail}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:${member.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, "_self");
    event.currentTarget.reset();
  };

  return (
    <section>
      <div className={`${compact ? "mb-6" : "mb-8"} text-center`}>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-pink-600 dark:text-pink-300">
          {eyebrow}
        </p>
        <h3 className="text-2xl font-bold sm:text-3xl">{title}</h3>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
          {description}
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {teamMembers.map((member) => (
          <article
            key={member.id}
            className="group overflow-hidden rounded-[22px] border border-slate-200/70 bg-white/90 shadow-xl shadow-slate-200/45 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-2xl hover:shadow-slate-200/55 dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/10"
          >
            <div className="relative overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className={`h-56 w-full object-cover ${
                  member.imagePosition || "object-top"
                } transition duration-500 group-hover:scale-[1.03]`}
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/70 to-transparent" />
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center rounded-full border border-white/30 bg-white/85 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur-sm dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-200">
                  Team Profile
                </span>
              </div>
            </div>

            <div className="p-4">
              <p className="text-xl font-semibold text-slate-900 dark:text-white">
                {member.name}
              </p>
              <p className="mt-2 inline-flex rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                {member.role}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {member.bio}
              </p>

              <form
                onSubmit={(event) => handleEmailSubmit(event, member)}
                className="mt-4 rounded-2xl border border-slate-200/70 bg-slate-50/90 p-3 dark:border-white/10 dark:bg-slate-950/35"
              >
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                  Send message via email
                </div>
                <input
                  type="email"
                  name="senderEmail"
                  placeholder="Your email"
                  className="mb-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500"
                />
                <textarea
                  name="message"
                  rows="2"
                  required
                  placeholder={`Message ${member.name}`}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/25"
                >
                  <Send className="h-4 w-4" />
                  Send Email
                </button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TeamIdentitySection;
