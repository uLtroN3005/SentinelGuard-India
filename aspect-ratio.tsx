import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Crosshair,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Phone,
  Shield,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

type LocationState =
  | { status: "idle"; error?: string }
  | { status: "loading"; error?: string }
  | {
      status: "ready";
      latitude: number;
      longitude: number;
      accuracy: number;
      error?: string;
    }
  | { status: "error"; error: string };

function buildMapsUrl(latitude: number, longitude: number, query: string) {
  return `https://www.google.com/maps/search/${encodeURIComponent(query)}/@${latitude},${longitude},14z`;
}

function formatCoordinate(value: number) {
  return value.toFixed(6);
}

export function LocationHelpModal() {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState<LocationState>({ status: "idle" });
  const { toast } = useToast();

  const locationLink = useMemo(() => {
    if (location.status !== "ready") {
      return "";
    }

    return `https://maps.google.com/?q=${location.latitude},${location.longitude}`;
  }, [location]);

  const nearestHelpLinks = useMemo(() => {
    if (location.status !== "ready") {
      return [];
    }

    return [
      {
        title: "Nearest cyber crime police help",
        note: "Search nearby cyber crime cells or police stations that handle cyber fraud complaints.",
        href: buildMapsUrl(location.latitude, location.longitude, "cyber crime police station"),
        icon: Shield,
      },
      {
        title: "Nearest police station",
        note: "If a cyber cell is not nearby, visit the closest police station with your complaint draft and evidence.",
        href: buildMapsUrl(location.latitude, location.longitude, "police station"),
        icon: MapPin,
      },
      {
        title: "Nearest bank branch",
        note: "For recent financial fraud, contact your bank immediately to block cards/accounts and dispute transactions.",
        href: buildMapsUrl(location.latitude, location.longitude, "bank branch"),
        icon: Navigation,
      },
    ];
  }, [location]);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocation({
        status: "error",
        error: "Location sharing is not supported by this browser.",
      });
      return;
    }

    setLocation({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          status: "ready",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      (error) => {
        const message =
          error.code === error.PERMISSION_DENIED
            ? "Location permission was blocked. You can still use the map search links manually."
            : "Unable to get your current location. Please try again or search manually.";
        setLocation({ status: "error", error: message });
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000,
      },
    );
  };

  const copyLocation = async () => {
    if (!locationLink || location.status !== "ready") {
      return;
    }

    await navigator.clipboard.writeText(
      `My current location: ${locationLink} (${formatCoordinate(location.latitude)}, ${formatCoordinate(location.longitude)})`,
    );
    toast({
      title: "Location copied",
      description: "Share it with police, bank support, or a trusted family member if needed.",
    });
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        className="border-primary/30 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        data-testid="button-location-help"
      >
        <MapPin className="w-4 h-4 mr-2" />
        Location Help
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-4 backdrop-blur-sm">
          <div className="w-full sm:max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-border bg-card shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card/95 p-5 backdrop-blur">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                  <Crosshair className="h-5 w-5 text-primary" />
                  Share Current Location
                </h2>
                <p className="text-sm text-muted-foreground">
                  Find nearby help and copy a location link. Nothing is stored.
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-white"
                data-testid="button-close-location-help"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
                <div className="flex gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <p>
                    For recent money loss, call <a href="tel:1930" className="font-semibold underline">1930</a> immediately first. Location help is for finding nearby police/cyber support.
                  </p>
                </div>
              </div>

              {location.status !== "ready" && (
                <Button
                  type="button"
                  onClick={requestLocation}
                  disabled={location.status === "loading"}
                  className="h-12 w-full font-semibold"
                  data-testid="button-share-current-location"
                >
                  {location.status === "loading" ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Getting secure location...
                    </>
                  ) : (
                    <>
                      <Crosshair className="mr-2 h-5 w-5" />
                      Share My Current Location
                    </>
                  )}
                </Button>
              )}

              {location.status === "error" && (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive-foreground">
                  {location.error}
                </div>
              )}

              {location.status === "ready" && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
                    <div className="mb-3 flex items-center gap-2 text-primary">
                      <Check className="h-5 w-5" />
                      <span className="font-semibold">Location ready</span>
                    </div>
                    <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-muted-foreground">Latitude</dt>
                        <dd className="font-mono text-white">{formatCoordinate(location.latitude)}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Longitude</dt>
                        <dd className="font-mono text-white">{formatCoordinate(location.longitude)}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-muted-foreground">Approximate accuracy</dt>
                        <dd className="font-mono text-white">{Math.round(location.accuracy)} metres</dd>
                      </div>
                    </dl>
                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <Button type="button" variant="outline" onClick={copyLocation} data-testid="button-copy-location">
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Location Link
                      </Button>
                      <a href={locationLink} target="_blank" rel="noopener noreferrer">
                        <Button type="button" variant="outline" className="w-full">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Open in Maps
                        </Button>
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-semibold text-white">Nearest cyber security help</h3>
                    {nearestHelpLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.title}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-xl border border-border bg-secondary/30 p-4 transition-colors hover:border-primary/50 hover:bg-secondary/50"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex gap-3">
                              <div className="mt-0.5 rounded-lg border border-primary/30 bg-primary/10 p-2 text-primary">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="font-medium text-white">{item.title}</p>
                                <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                              </div>
                            </div>
                            <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-primary" />
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a href="tel:1930">
                  <Button type="button" variant="secondary" className="w-full">
                    <Phone className="mr-2 h-4 w-4 text-primary" />
                    Call 1930
                  </Button>
                </a>
                <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">
                  <Button type="button" variant="secondary" className="w-full">
                    <Shield className="mr-2 h-4 w-4 text-primary" />
                    Cybercrime Portal
                  </Button>
                </a>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                Your location is requested by your browser only after you tap the button. This app does not save it.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}