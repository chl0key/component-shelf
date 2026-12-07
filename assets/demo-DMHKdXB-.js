var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/job-listing-component.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: based on the upstream docs example; imports point at files on this shelf.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import JobListingComponent, {
  Resend,
  Supabase,
  Turso,
} from "./smooth-job-listing-component";

const Example = () => {
  const sampleJobs = [
    {
      company: "Resend",
      job_description:
        "We're looking for a senior frontend engineer to help us build the future of email infrastructure. You'll work on our React-based dashboard and help scale our platform.",
      job_time: "Full-time",
      location: "San Francisco",
      logo: <Resend className="h-8 w-8" />,
      remote: "Hybrid",
      salary: "$120k - $180k",
      title: "Senior Frontend Engineer",
    },
    {
      company: "Turso",
      job_description:
        "Join our team to build the next generation of edge database technology. You'll work with Rust and help optimize our distributed database system.",
      job_time: "Full-time",
      location: "Remote",
      logo: <Turso className="h-8 w-8" />,
      remote: "Yes",
      salary: "$100k - $150k",
      title: "Backend Developer",
    },
    {
      company: "Supabase",
      job_description:
        "Help developers around the world discover and adopt Supabase. You'll create content, speak at conferences, and build community around our open-source platform.",
      job_time: "Full-time",
      location: "Remote",
      logo: <Supabase className="h-8 w-8" />,
      remote: "Yes",
      salary: "$90k - $130k",
      title: "Developer Advocate",
    },
  ];

  return (
    <div className="flex min-h-[600px] items-center justify-center">
      <JobListingComponent
        jobs={sampleJobs}
        onJobClick={(job) => console.log("Job clicked:", job.company)}
      />
    </div>
  );
};

export default Example;
`;export{e as default};