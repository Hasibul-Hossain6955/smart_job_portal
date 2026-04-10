import React, { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

const GOOGLE_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

const loadGoogleScript = () => {
  const existingScript = document.querySelector(
    `script[src="${GOOGLE_SCRIPT_SRC}"]`,
  );

  if (existingScript) {
    if (window.google?.accounts?.id) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      existingScript.addEventListener("load", resolve, { once: true });
      existingScript.addEventListener("error", reject, { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = GOOGLE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

const GoogleAuthButton = ({ onSuccess, disabled = false, text = "signin_with" }) => {
  const buttonRef = useRef(null);
  const callbackRef = useRef(onSuccess);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    callbackRef.current = onSuccess;
  }, [onSuccess]);

  useEffect(() => {
    let cancelled = false;

    if (!clientId) {
      setError("Google Client ID is missing");
      return;
    }

    loadGoogleScript()
      .then(() => {
        if (cancelled || !buttonRef.current) {
          return;
        }

        if (!window.google?.accounts?.id) {
          setError("Google sign-in could not be initialized");
          return;
        }

        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (response) => callbackRef.current?.(response),
        });

        buttonRef.current.innerHTML = "";
        window.google.accounts.id.renderButton(buttonRef.current, {
          theme: "outline",
          size: "large",
          type: "standard",
          shape: "pill",
          text,
          width: buttonRef.current.offsetWidth || 360,
        });

        setReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setError("Google sign-in could not be loaded");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [clientId, text]);

  if (error) {
    return (
      <div className="rounded-2xl border border-amber-400/20 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-200">
        {error}
      </div>
    );
  }

  return (
    <div
      className={`relative min-h-[44px] rounded-2xl ${
        disabled ? "pointer-events-none opacity-50" : ""
      }`}
    >
      {!ready && (
        <div className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 text-sm font-medium text-slate-200">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading Google...
        </div>
      )}
      <div ref={buttonRef} className="flex justify-center" />
    </div>
  );
};

export default GoogleAuthButton;
