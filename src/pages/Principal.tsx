import React from "react";



const principal = {
  name: "Dr. D. Mythili",
  qualifications: "MPT (Neuro.), MSc (Counsel. Psychol.), Ph.D., MIAP",
  role: "Principal",
  college: "Madha College of Physiotherapy",
  image: "/managementand faculty/Dr D. Mythili.png",
};

export default function Principal() {
  return (
    <main className="principal-page">
      <style>{`
        .principal-page {
          --forest: #003b2b;
          --forest-dark: #00251b;
          --gold: #d9a83e;
          --gold-dark: #a97b1c;
          --ivory: #fbf8f0;
          --text: #17231e;

          /* Animation settings: change these to tune the feel */
          --photo-lift: -40px;       /* vertical offset of the photo card */
          --photo-slide: -140px;     /* how far left the card starts */
          --photo-duration: 1.1s;    /* slide-in speed */
          --fade-duration: 1.2s;     /* fade-up speed */
          --fade-distance: 28px;     /* how far text rises while fading */

          width: 100%;
          overflow: hidden;
          color: var(--text);
          background: var(--ivory);
          font-family: Arial, Helvetica, sans-serif;
        }

        .principal-page *,
        .principal-page *::before,
        .principal-page *::after {
          box-sizing: border-box;
        }

        /* ---------- KEYFRAMES ---------- */
        @keyframes photoSlideIn {
          from {
            opacity: 0;
            transform: translate(var(--photo-slide), var(--photo-lift));
          }
          to {
            opacity: 1;
            transform: translate(0, var(--photo-lift));
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(var(--fade-distance));
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* ---------- LAYOUT ---------- */
        .principal-hero {
          display: grid;
          grid-template-columns: 380px minmax(0, 1fr);
          align-items: center;
          gap: 40px;
          max-width: 100%;
          margin: 0 auto;
          padding: 40px 4% 60px 200px;
        }
            .principal-photo-frame {
  position: static;
  width: 100%;
  max-width: 380px;
  justify-self: center;
  margin-left: 250px;      /* moves the photo 200px right; use a negative value to go left */
  overflow: hidden;
  border: 2px solid var(--gold);
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 12px 30px rgba(92, 66, 16, 0.18);
  transform: translate(0, var(--photo-lift));
  animation: photoSlideIn var(--photo-duration) cubic-bezier(0.22, 1, 0.36, 1) both;
}
  .principal-photo-frame {
  margin-top: 30px;
  /* keep everything else */
}

        
        .principal-photo {
          display: block;
          width: 100%;
          height: 380px;
          object-fit: cover;
          object-position: center top;
        }

        /* Gold caption strip under the photo */
        .principal-photo-caption {
          padding: 16px 12px 20px;
          text-align: center;
          color: var(--forest-dark);
          background: linear-gradient(115deg, #e6bb59, #ffe5a0, #d5a13b);
        }

        .principal-photo-caption h2 {
          margin: 0 0 6px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 24px;
          line-height: 1.3;
          font-weight: 700;
        }

        .principal-photo-caption p {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
        }

        /* ---------- RIGHT COLUMN ---------- */
        .principal-details {
          min-width: 0;
        }

        .principal-intro {
          min-width: 0;
          margin-bottom: 24px;
          animation: fadeUp var(--fade-duration) ease-out 0.6s both;
        }

        .principal-title {
           margin: 14px 114px 2px;
          color: var(--forest);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(26px, 3vw, 35px);
          line-height: 1.12;
          font-weight: 700;
        }

        .principal-qualifications {
          margin: 8px 114px 0;
          color: #3b4a43;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
          line-height: 1.5;
        }

        .principal-role {
          margin: 14px 114px 2px;
          color: var(--gold-dark);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 22px;
          font-weight: 700;
        }

        .principal-college {
        padding: 0 114px 0;
          color: #26312c;
          font-size: 15px;
          line-height: 1.6;
           margin: 0px 0 25px;
        }

        /* ---------- MESSAGE ---------- */
        .principal-message-block {
          min-width: 0;
          margin: 0;
          padding: 0;
          border-top: none;
        }

        .principal-section-heading {
          margin: 0 114px 6px;
          color: var(--forest);
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(21px, 4vw, 24px);
          line-height: 1.35;
          font-weight: 700;
          animation: fadeUp var(--fade-duration) ease-out 0.9s both;
        }

        .principal-heading-underline {
          width: 100px;
          height: 3px;
          margin: 8px 114px 14px;
          background: var(--gold);
          transform-origin: left center;
          animation: fadeUp var(--fade-duration) ease-out 1s both;
        }

        .principal-message-text {
          column-count: 1;
        }

       .principal-message p {
  margin: 0 0 13px;
  padding: 0 270px 0px 114px;       /* top/bottom 0, left/right 20px */
  color: #26312c;
  font-size: 17px;
  line-height: 1.6;
  text-align: justify;
  hyphens: none;
  animation: fadeUp var(--fade-duration) ease-out both;
}

        /* Paragraphs rise one after another */
        .principal-message p:nth-child(1) { animation-delay: 1.1s; }
        .principal-message p:nth-child(2) { animation-delay: 1.3s; }
        .principal-message p:nth-child(3) { animation-delay: 1.5s; }
        .principal-message p:nth-child(4) { animation-delay: 1.7s; }

        /* ---------- RESPONSIVE ---------- */
        @media (max-width: 900px) {
          .principal-page {
            --photo-slide: -80px;
          }

          .principal-hero {
            grid-template-columns: 260px minmax(0, 1fr);
            align-items: center;
            gap: 28px;
            padding: 32px 5% 16px;
          }

          .principal-photo {
            height: 360px;
          }
        }

        @media (max-width: 640px) {
          .principal-page {
            --photo-lift: 0px;
            --photo-slide: -60px;
          }

          .principal-hero {
            grid-template-columns: 1fr;
            gap: 24px;
            padding: 30px 20px 14px;
          }

          .principal-photo-frame {
            max-width: 280px;
          }

          .principal-photo {
            height: 340px;
          }

          .principal-title {
            font-size: 26px;
          }

          .principal-qualifications,
          .principal-college {
            font-size: 13px;
          }

          .principal-role {
            font-size: 17px;
          }

          .principal-message p {
            font-size: 14px;
          }
        }

        /* Respect users who turn off motion */
        @media (prefers-reduced-motion: reduce) {
          .principal-photo-frame,
          .principal-intro,
          .principal-section-heading,
          .principal-heading-underline,
          .principal-message p {
            animation: none;
          }
        }
          .principal-photo-caption p.caption-bold {
  font-weight: 700;
  font-size: 15px;
}
      `}</style>

      <section className="principal-hero">
        <div className="principal-photo-frame">
          <img
            className="principal-photo"
            src={principal.image}
            alt={principal.name}
          />

          <div className="principal-photo-caption">
  <h2>{principal.name}</h2>
  <p>{principal.qualifications}</p>
  <p className="caption-bold">{principal.role}</p>
  <p className="caption-bold">{principal.college}</p>
</div>
        </div>

        <div className="principal-details">
          <div className="principal-intro">
            <p className="principal-role">{principal.role}</p>
            
            <h1 className="principal-title">{principal.name}</h1>
            
            
          </div>

          <div className="principal-message principal-message-block">
            <h2 className="principal-section-heading">
              Message from the Principal
            </h2>

            <div className="principal-heading-underline" />

            <div className="principal-message-text">
              <p>
                I, Dr. Mythili, the Principal of MCOP, aim to provide
                excellence to students through my visionary leadership and
                dedication in teaching. As Principal of Madha College of
                Physiotherapy (MCOP), I have provided an excellent environment
                which encourages academic growth, research and development.
              </p>

              <p>
                I have over 16 years’ experience in the academic field. I have
                a Master’s degree in Physiotherapy (Neurology), PhD in
                Physiotherapy and Masters in Counselling Psychology. My wide
                range of knowledge enables me to provide high-quality
                healthcare and education.
              </p>

              <p>
                My passion lies in research and innovation and I have made many
                contributions within the field of Neuro-rehabilitation. I
                received a Research Grant from The Tamil Nadu Dr. M.G.R.
                Medical University and was awarded Patent Rights by the
                Intellectual Property Rights Authority of India for my
                invention, Modified Nine-Hole Peg Test (Digital Version), a
                tool to assess dexterity.
              </p>

              <p>
                I have published and co-authored many research papers in
                indexed and non-indexed national and international journals,
                and my research focuses on Neurorehabilitation. Madha College
                of Physiotherapy under my leadership provides high-quality
                education with excellence in academics, clinical practice,
                ethical values and research.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}