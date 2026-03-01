export function track(event: string, data?: Record<string, any>) {
  if (process.env.NODE_ENV === "production") {
    // TODO: integrate with a real analytics provider like Segment/Amplitude
  }
  console.log("TRACK", event, data);
}
