"use client";

// ** import core packages
import { useState, useEffect } from "react";

// ** import components
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

// ** import utils
import { getLocalStorage, setLocalStorage } from "@/lib/storageHelper";
import { cn } from "@/lib/utils";

export default function CookieBanner() {
  const [cookieConsent, setCookieConsent] = useState(false);

  useEffect(() => {
    const storedCookieConsent = getLocalStorage("cookie_consent", null);

    setCookieConsent(storedCookieConsent);
  }, [setCookieConsent]);

  useEffect(() => {
    const newValue = cookieConsent ? "granted" : "denied";

    // Check if gtag is available before calling it
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("consent", "update", {
        analytics_storage: newValue,
      });
    }

    setLocalStorage("cookie_consent", cookieConsent);

    //For Testing
    console.log("Cookie Consent: ", cookieConsent);
  }, [cookieConsent]);
  return (
    <Card
      className={cn(
        `fixed bottom-10 left-10 max-w-sm flex  justify-between items-center flex-col sm:flex-row gap-4 bg-background rounded-lg shadow  `,
        cookieConsent != null ? "hidden" : "flex"
      )}
    >
      <CardContent>
        <div className="space-y-4">
          {/* Title */}
          <h3 className="text-xl md:text-2xl font-semibold text-foreground">
            I use cookies
          </h3>

          {/* Description */}
          <p className="text-base">
            Hi, this website uses essential cookies to ensure its proper
            operation and tracking cookies to understand how you interact with
            it. The latter will be set only upon approval.{" "}
          </p>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button onClick={() => setCookieConsent(true)} className="flex-1 ">
              Accept
            </Button>
            <Button
              onClick={() => setCookieConsent(false)}
              variant="outline"
              className="flex-1 "
            >
              Decline
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
