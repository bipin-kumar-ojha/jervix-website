export type ClientVideoReview = {
  id: string;
  metaLabel: string;
  quote: string;
  authorName: string;
  initials: string;
  companyName: string;
  badgeText: string;
  videoSrc: string;
  videoCaptionRole: string;
};

export const CLIENT_REVIEWS: ClientVideoReview[] = [
  {
    id: "amit-solidity-labs",
    metaLabel: "Client review | Complete web platform",
    quote:
      "Jervix Technologies delivered our complete web platform for Solidity Labs cleanly and on schedule. Bipin and his team understand technical and business requirements quickly and execute with high quality. Highly recommended for any startup or tech company looking for end-to-end development.",
    authorName: "Amit",
    initials: "A",
    companyName: "Solidity Labs",
    badgeText: "Ongoing partner",
    videoSrc: "/assets/Jervix_testimonial_amit.mp4",
    videoCaptionRole: "Platform Engineering Review",
  },
];
