// calendar.test.ts: kalenterin apufunktioiden yksikkötestit (Vitest, npm test).
import { describe, expect, it } from "vitest";
import { filterUpcoming, groupByWeek, isoWeek, formProvider, googleCalendarUrl, cancelHref, serviceHref, signupHref, signupLabel, toIcs, type CalendarEvent } from "./calendar";

const e: CalendarEvent = {
  id: "t1",
  title: "Yin jooga",
  start: "2026-11-18T17:30:00+02:00",
  end: "2026-11-18T18:45:00+02:00",
  location: "Sali, Siilinjärvi",
  description: "Ota alusta mukaan; vesipullo, pyyhe.\nTervetuloa!",
};

describe("filterUpcoming", () => {
  it("piilottaa päättyneet, mutta näyttää käynnissä olevan tunnin", () => {
    const during = new Date("2026-11-18T18:00:00+02:00").getTime();
    const after = new Date("2026-11-18T18:46:00+02:00").getTime();
    expect(filterUpcoming([e], during)).toHaveLength(1);
    expect(filterUpcoming([e], after)).toHaveLength(0);
  });
});

describe("toIcs", () => {
  const ics = toIcs(e, "https://tahkonamanda.fi/", "20261110T120000Z");
  it("on iCalendar-muotoa CRLF-rivinvaihdoin ja UTC-ajoin", () => {
    expect(ics.startsWith("BEGIN:VCALENDAR\r\n")).toBe(true);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
    expect(ics).toContain("DTSTART:20261118T153000Z");
    expect(ics).toContain("DTEND:20261118T164500Z");
    expect(ics).toContain("UID:t1@tahkonamanda.fi");
  });
  it("koodaa erikoismerkit ja taittaa pitkät rivit", () => {
    expect(ics.replace(/\r\n /g, "")).toContain("DESCRIPTION:Ota alusta mukaan\\; vesipullo\\, pyyhe.\\nTervetuloa!");
    for (const line of ics.split("\r\n")) expect(line.length).toBeLessThanOrEqual(75);
  });
});

describe("formProvider", () => {
  it("tunnistaa lomakepalvelun tietosuojatekstiä varten", () => {
    expect(formProvider("https://forms.cloud.microsoft/r/SCYtDm1Ypb")?.company).toBe("Microsoft");
    expect(formProvider("https://forms.office.com/r/abc")?.name).toBe("Microsoft Forms");
    expect(formProvider("https://docs.google.com/forms/d/e/x/viewform")?.name).toBe("Google Forms");
    expect(formProvider("https://example.com/lomake")?.name).toBe("verkkolomake");
    expect(formProvider(null)).toBeNull();
  });
});

describe("linkit", () => {
  it("Google-kalenterin linkki sisältää ajat UTC:nä", () => {
    expect(googleCalendarUrl(e)).toContain("dates=20261118T153000Z%2F20261118T164500Z");
  });
  it("ilmoittautuminen on valmiiksi täytetty sähköposti", () => {
    const href = signupHref(e, null, null);
    expect(href).toMatch(/^mailto:[^?]+\?subject=/);
    expect(decodeURIComponent(href)).toContain("Yin jooga");
    expect(signupHref(e, "https://forms.example/x", null)).toBe("https://forms.example/x");
    // Valmiiksi täytetty Forms-linkki: tunti lomakkeen vaihtoehdon muodossa
    expect(signupLabel(e)).toBe("Yin jooga ke 18.11. klo 17.30");
    expect(signupHref(e, "https://forms.example/x", "https://forms.example/x?r1={tunti}")).toBe(
      `https://forms.example/x?r1=${encodeURIComponent("Yin jooga ke 18.11. klo 17.30")}`,
    );
  });
  it("peruutus on valmis sähköposti, jossa tunti samassa muodossa kuin lomakkeessa", () => {
    const url = new URL(cancelHref(e));
    expect(url.protocol).toBe("mailto:");
    expect(url.searchParams.get("subject")).toBe("Peruutus: Yin jooga ke 18.11. klo 17.30");
    expect(url.searchParams.get("body")).toContain("perun ilmoittautumiseni tunnille Yin jooga ke 18.11. klo 17.30");
  });
  it("tunnin nimi löytää samannimisen palvelun", () => {
    expect(serviceHref("vesijumppa")).toBe("/liikunta/#vesijumppa");
    expect(serviceHref("Personal Training")).toBe("/valmennus/#personal-training");
    expect(serviceHref("Tuntematon tunti")).toBeNull();
  });
});

describe("viikkoryhmittely", () => {
  const ev = (start: string): CalendarEvent => ({ id: start, title: "HIIT", start, end: start, location: "", description: "" });

  it("ISO-viikot: vuodenvaihde ja tavallinen viikko", () => {
    expect(isoWeek("2026-12-14")).toBe(51);
    expect(isoWeek("2026-12-31")).toBe(53); // 2026 on 53 viikon vuosi
    expect(isoWeek("2027-01-04")).toBe(1);
  });

  it("ryhmittelee kuluvasta viikosta alkaen, säilyttää välissä olevan tyhjän viikon ja karsii lopun tyhjät", () => {
    const now = Date.parse("2026-12-16T10:00:00+02:00"); // keskiviikko, viikko 51
    const groups = groupByWeek(
      [ev("2026-12-17T18:00:00+02:00"), ev("2026-12-30T18:00:00+02:00"), ev("2027-01-02T10:00:00+02:00")],
      now,
    );
    expect(groups.map((g) => g.week)).toEqual([51, 52, 53]);
    expect(groups.map((g) => g.offset)).toEqual([0, 1, 2]);
    expect(groups.map((g) => g.events.length)).toEqual([1, 0, 2]);
    expect(groups[0].range).toBe("14.–20.12.");
    expect(groups[2].range).toBe("28.12.–3.1.");
  });

  it("kuluva viikko jää pois, jos sillä ei ole enää tunteja (esim. sunnuntaina)", () => {
    const now = Date.parse("2026-12-13T12:00:00+02:00"); // su, viikko 50
    const groups = groupByWeek([ev("2026-12-15T18:00:00+02:00")], now);
    expect(groups.map((g) => [g.week, g.offset])).toEqual([[51, 1]]);
  });

  it("myöhäisilta Helsingin aikaa: sunnuntai klo 23.30 kuuluu vielä samaan viikkoon", () => {
    const now = Date.parse("2026-12-20T21:00:00Z"); // su 20.12. klo 23.00 Helsingissä
    const groups = groupByWeek([ev("2026-12-20T23:30:00+02:00")], now);
    expect(groups[0].week).toBe(51);
    expect(groups[0].events).toHaveLength(1);
  });
});
