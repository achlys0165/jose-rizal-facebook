import React, { useState } from "react";

import {
  Search,
  Home,
  Users,
  MessageCircle,
  Bell,
  ChevronDown,
  MoreHorizontal,
  ThumbsUp,
  MessageSquare,
  Share2,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
  CalendarDays,
  Globe,
  Camera,
  Heart,
  UserPlus,
  BookOpen,
  Info,
  Flag
} from "lucide-react";


function App() {

  const [activeTab, setActiveTab] = useState("Posts");


  /*
  =====================================================
  HISTORICAL FACEBOOK POSTS
  =====================================================
  */

  const posts = [

    {
      date: "October 1886",
      location: "Berlin, Germany",
      context: "Writing Noli Me Tangere",

      text:
        "There are truths that must be written, even when they are difficult to face. I continue working on this novel with the hope that my countrymen will recognize the conditions of our society and reflect upon what must change.",

      explanation:
        "This post is based on Rizal's time in Berlin, where he completed Noli Me Tangere in 1887. The novel portrayed the abuses and social conditions experienced by Filipinos under Spanish colonial rule.",

      image: "/images/noli-writing.jpg",

      reactions: 1887,
      comments: 3,
      shares: 47,

      commentList: [

        {
          name: "Marcelo H. del Pilar",
          role: "Fellow Filipino reformist",
          text:
            "Your work speaks of realities that many are afraid to discuss. Continue, my friend.",
          type: "supportive"
        },

        {
          name: "Graciano López Jaena",
          role: "Filipino reformist",
          text:
            "I look forward to reading it. May your words reach those who need to hear them.",
          type: "supportive"
        },

        {
          name: "Anonymous Spanish Official",
          role: "Critical reaction",
          text:
            "Such writings may cause unnecessary unrest among the people.",
          type: "critical"
        }

      ]
    },


    {
      date: "June 1882",
      location: "Madrid, Spain",
      context: "Travels and Studies in Europe",

      text:
        "A new chapter begins. Leaving home is never easy, but there is much to learn beyond our shores. I hope to deepen my studies and bring what I learn back to my countrymen.",

      explanation:
        "This post represents Rizal's decision to travel to Spain in 1882 to continue his education. His time in Europe allowed him to study medicine, philosophy, languages, and other fields while meeting fellow Filipino reformists.",

      image: "/images/rizal-europe.jpg",

      reactions: 1246,
      comments: 3,
      shares: 36,

      commentList: [

        {
          name: "Paciano Rizal",
          role: "Brother",
          text:
            "Study well, Pepe. Remember that whatever knowledge you gain, you carry it with you for our country.",
          type: "supportive"
        },

        {
          name: "Ferdinand Blumentritt",
          role: "Friend and scholar",
          text:
            "Europe has much to offer, but I believe the Philippines will benefit greatly from your studies.",
          type: "supportive"
        },

        {
          name: "Maria Santos",
          role: "Modern student reaction",
          text:
            "Imagine leaving your home country at such a young age just to pursue your education. Truly inspiring.",
          type: "modern"
        }

      ]
    },


    {
      date: "1890",
      location: "Brussels, Belgium",
      context: "Education and Reform",

      text:
        "A nation cannot progress if its people are denied the opportunity to learn. Education should teach us not only what to think, but how to think, question, and understand the world around us.",

      explanation:
        "This post represents Rizal's strong belief in education as a means of improving Filipino society. His writings emphasized knowledge, reason, dignity, and peaceful reform.",

      image: "/images/rizal-education.jpg",

      reactions: 1532,
      comments: 3,
      shares: 74,

      commentList: [

        {
          name: "Marcelo H. del Pilar",
          role: "Fellow Filipino reformist",
          text:
            "An educated people will always be more capable of understanding their rights.",
          type: "supportive"
        },

        {
          name: "Filipino Student",
          role: "Student reaction",
          text:
            "Your words remind us that education is more than simply receiving a diploma.",
          type: "supportive"
        },

        {
          name: "Anonymous Spanish Official",
          role: "Critical reaction",
          text:
            "Your ideas encourage Filipinos to question the authority of the government.",
          type: "critical"
        }

      ]
    },


    {
      date: "December 1891",
      location: "Ghent, Belgium",
      context: "Love for the Philippines",

      text:
        "Distance has taught me that one may travel far from home without ever leaving it behind. Wherever I go, I carry with me the memory of the Philippines and the hope that one day our people may live with dignity, knowledge, and freedom.",

      explanation:
        "This post reflects Rizal's deep attachment to the Philippines despite spending many years abroad. His writings and reformist activities were motivated by his desire for the welfare, dignity, and progress of his countrymen.",

      image: "/images/rizal-philippines.jpg",

      reactions: 2189,
      comments: 3,
      shares: 102,

      commentList: [

        {
          name: "Juan Luna",
          role: "Friend and Filipino artist",
          text:
            "No matter how far we travel, our homeland remains close to us.",
          type: "supportive"
        },

        {
          name: "Ferdinand Blumentritt",
          role: "Friend and scholar",
          text:
            "Your love for the Philippines is evident in everything you write.",
          type: "supportive"
        },

        {
          name: "Carlo Reyes",
          role: "Modern student reaction",
          text:
            "It's amazing how relevant this idea still feels today.",
          type: "modern"
        }

      ]
    }

  ];


  return (

    <div className="app">




      {/* =================================================
          NAVIGATION BAR
      ================================================= */}

      <header className="navbar">


        <div className="nav-left">


          <div className="facebook-logo">
            f
          </div>


          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search Facebook"
            />

          </div>

        </div>



        <nav className="nav-center">


          <button className="nav-icon active">

            <Home size={22} />

          </button>


          <button className="nav-icon">

            <Users size={22} />

          </button>


          <button className="nav-icon">

            <MessageCircle size={22} />

          </button>


        </nav>



        <div className="nav-right">


          <button className="round-button">

            <MessageCircle size={19} />

          </button>


          <button className="round-button">

            <Bell size={19} />

          </button>


          <button className="profile-small">

            <img
              src="/images/rizal-profile.jpg"
              alt="José Rizal"
            />

          </button>


          <button className="round-button">

            <ChevronDown size={18} />

          </button>


        </div>

      </header>



      {/* =================================================
          PROFILE
      ================================================= */}

      <main>


        <section className="profile-header">


          {/* COVER */}

          <div className="cover-photo">




            <button className="edit-cover">

              <Camera size={16} />

              Edit cover photo

            </button>

          </div>



          {/* PROFILE INFORMATION */}

          <div className="profile-main">


            <div className="profile-picture-container">


              <img
                className="profile-picture"
                src="/images/rizal-profile.jpg"
                alt="Dr. José Rizal"
              />


            </div>



            <div className="profile-information">


              <h1>

                Dr. José Rizal

                <span className="verified">
                  ✓
                </span>

              </h1>


              <p className="username">

                @JoseRizalPH

              </p>


              <p className="followers">

                2.4K followers · 312 following

              </p>

            </div>



            <div className="profile-actions">


              <button className="primary-button">

                <UserPlus size={17} />

                Follow

              </button>


              <button className="secondary-button">

                <MessageCircle size={17} />

                Message

              </button>


              <button className="secondary-button icon-only">

                <MoreHorizontal size={19} />

              </button>


            </div>

          </div>



          {/* PROFILE TABS */}

          <div className="profile-tabs">


            {[

              "Posts",
              "About",
              "Friends",
              "Photos",
              "Videos"

            ].map((tab) => (

              <button

                key={tab}

                className={
                  activeTab === tab
                    ? "tab active"
                    : "tab"
                }

                onClick={() =>
                  setActiveTab(tab)
                }

              >

                {tab}

              </button>

            ))}


            <button className="tab-more">

              <MoreHorizontal size={18} />

            </button>


          </div>

        </section>



        {/* =================================================
            CONTENT
        ================================================= */}

        <section className="content">


          {/* =================================================
              LEFT COLUMN
          ================================================= */}

          <aside className="left-column">


            {/* INTRO */}

            <div className="card intro-card">


              <h2>
                Intro
              </h2>


              <p className="bio">

                Filipino nationalist, writer,
                physician, and reformist.
                Advocate for education,
                peaceful reform, and the
                dignity of the Filipino people.

              </p>



              <div className="info-row">

                <BriefcaseBusiness size={19} />

                <span>

                  Writer · Physician · Reformist

                </span>

              </div>



              <div className="info-row">

                <GraduationCap size={19} />

                <span>

                  Studied at Universidad
                  Central de Madrid

                </span>

              </div>



              <div className="info-row">

                <MapPin size={19} />

                <span>

                  Calamba, Laguna, Philippines

                </span>

              </div>



              <div className="info-row">

                <CalendarDays size={19} />

                <span>

                  Born June 19, 1861

                </span>

              </div>



              <div className="info-row">

                <Globe size={19} />

                <span>

                  Filipino Nationalist

                </span>

              </div>



              <button className="edit-details">

                Edit details

              </button>


            </div>



            {/* PHOTOS */}

            <div className="card">


              <div className="card-heading">


                <h2>
                  Photos
                </h2>


                <a href="#">
                  See all photos
                </a>


              </div>



              <div className="photo-grid">


                <img
                  src="/images/noli-writing.jpg"
                  alt="José Rizal writing Noli Me Tangere"
                />


                <img
                  src="/images/rizal-europe.jpg"
                  alt="José Rizal in Europe"
                />


                <img
                  src="/images/rizal-education.jpg"
                  alt="José Rizal studying"
                />


                <img
                  src="/images/rizal-philippines.jpg"
                  alt="José Rizal and the Philippines"
                />


                <img
                  src="/images/rizal-photo-1.jpg"
                  alt="José Rizal"
                />


                <img
                  src="/images/rizal-photo-2.jpg"
                  alt="José Rizal"
                />


              </div>

            </div>



            {/* FEATURED */}

            <div className="card">


              <div className="card-heading">

                <h2>
                  Featured
                </h2>

              </div>



              <div className="featured">


                <div className="featured-icon">

                  <BookOpen size={23} />

                </div>


                <div>

                  <strong>

                    Noli Me Tangere

                  </strong>

                  <p>

                    Published in 1887

                  </p>

                </div>


              </div>



              <div className="featured">


                <div className="featured-icon">

                  <GraduationCap size={23} />

                </div>


                <div>

                  <strong>

                    Education & Reform

                  </strong>

                  <p>

                    Advocating progress through knowledge

                  </p>

                </div>


              </div>

            </div>


          </aside>



          {/* =================================================
              CENTER COLUMN
          ================================================= */}

          <section className="center-column">


            {activeTab === "Posts" ? (

              <>


                {/* CREATE POST */}

                <div className="card create-post">


                  <div className="create-top">


                    <img

                      src="/images/rizal-profile.jpg"

                      alt="José Rizal"

                      className="mini-avatar"

                    />


                    <button className="post-input">

                      What's on your mind, José?

                    </button>


                  </div>



                  <div className="post-options">


                    <button>

                      <Camera size={20} />

                      Photo

                    </button>


                    <button>

                      <Heart size={20} />

                      Feeling

                    </button>


                    <button>

                      <BookOpen size={20} />

                      Historical Note

                    </button>


                  </div>

                </div>



                {/* POSTS */}

                {posts.map((post, index) => (

                  <Post
                    key={index}
                    post={post}
                  />

                ))}

              </>

            ) : (


              <div className="card placeholder-page">


                <BookOpen size={42} />


                <h2>

                  {activeTab}

                </h2>


                <p>

                  This section is part of the
                  historical José Rizal
                  Facebook simulation.

                </p>


              </div>

            )}

          </section>



          {/* =================================================
              RIGHT COLUMN
          ================================================= */}

          <aside className="right-column">


            {/* ABOUT */}

            <div className="card">


              <div className="card-heading">

                <h2>
                  About
                </h2>

              </div>



              <div className="detail-item">


                <strong>
                  Profession
                </strong>


                <p>

                  Physician, writer,
                  and reformist

                </p>

              </div>



              <div className="detail-item">


                <strong>
                  Known For
                </strong>


                <p>

                  Noli Me Tangere,
                  El Filibusterismo,
                  and his reformist writings

                </p>

              </div>



              <div className="detail-item">


                <strong>
                  Interests
                </strong>


                <p>

                  Medicine, literature,
                  education, languages,
                  science, and Philippine culture.

                </p>

              </div>



              <div className="detail-item">


                <strong>
                  Historical Period
                </strong>


                <p>

                  Spanish colonial Philippines

                </p>

              </div>

            </div>



            {/* FRIENDS */}

            <div className="card friends-card">


              <div className="card-heading">


                <div>

                  <h2>
                    Friends
                  </h2>


                  <p>
                    312 friends
                  </p>

                </div>


                <a href="#">
                  See all friends
                </a>


              </div>



              <div className="friends-grid">


                <Friend
                  name="Marcelo H. del Pilar"
                  image="/images/marcelo-del-pilar.jpg"
                />


                <Friend
                  name="Graciano López Jaena"
                  image="/images/graciano-lopez-jaena.jpg"
                />


                <Friend
                  name="Antonio Luna"
                  image="/images/antonio-luna.jpg"
                />


                <Friend
                  name="Juan Luna"
                  image="/images/juan-luna.jpg"
                />


                <Friend
                  name="Ferdinand Blumentritt"
                  image="/images/ferdinand-blumentritt.jpg"
                />


                <Friend
                  name="Andrés Bonifacio"
                  image="/images/andres-bonifacio.jpg"
                />


              </div>

            </div>



            {/* EDUCATIONAL NOTICE */}

            <div className="card simulation-card">


              <div className="simulation-icon">

                <Info size={23} />

              </div>


              <h3>

                Historical Simulation

              </h3>


              <p>

                This profile is a creative
                reconstruction of how José Rizal's
                life, ideas, travels, and writings
                could be presented through a
                modern social-media interface.

              </p>


              <span>

                Fictional educational project

              </span>


            </div>


          </aside>

        </section>

      </main>



      {/* =================================================
          FOOTER
      ================================================= */}

      <footer>

        <span>
          Historical Educational Simulation
        </span>

        <span>
          ·
        </span>

        <span>
          José Rizal
        </span>

        <span>
          ·
        </span>

        <span>
          Created for academic purposes
        </span>

      </footer>


    </div>
  );
}



/*
=====================================================
POST COMPONENT
=====================================================
*/

function Post({ post }) {

  return (

    <article className="card post">


      {/* POST HEADER */}

      <div className="post-header">


        <img

          src="/images/rizal-profile.jpg"

          alt="José Rizal"

          className="mini-avatar"

        />


        <div className="post-author">


          <strong>

            Dr. José Rizal

          </strong>


          <span>

            {post.date} · 🌐

          </span>


        </div>


        <button className="more">

          <MoreHorizontal size={20} />

        </button>


      </div>



      {/* LOCATION / CONTEXT */}

      <div className="post-context">


        <MapPin size={14} />


        <span>

          {post.location}

        </span>


        <span className="context-separator">

          ·

        </span>


        <strong>

          {post.context}

        </strong>


      </div>



      {/* POST TEXT */}

      <p className="post-text">

        {post.text}

      </p>



      {/* IMAGE */}

      <div className="post-image">


        <img

          src={post.image}

          alt={post.context}

        />


      </div>




      {/* STATISTICS */}

      <div className="post-stats">


        <div className="reaction-count">


          <span className="reaction-icon">

            <ThumbsUp size={12} />

          </span>


          {post.reactions}


        </div>


        <div>

          {post.comments} comments ·{" "}

          {post.shares} shares

        </div>


      </div>



      {/* ACTIONS */}

      <div className="post-actions">


        <button>

          <ThumbsUp size={19} />

          Like

        </button>


        <button>

          <MessageSquare size={19} />

          Comment

        </button>


        <button>

          <Share2 size={19} />

          Share

        </button>


      </div>



      {/* COMMENTS */}

      <div className="comments-section">


        {post.commentList.map(
          (comment, index) => (

            <Comment
              key={index}
              comment={comment}
            />

          )
        )}


      </div>


    </article>

  );
}



/*
=====================================================
COMMENT COMPONENT
=====================================================
*/

function Comment({ comment }) {

  return (

    <div className="comment">


      <div className="comment-avatar">

        <div className="comment-avatar-placeholder">

          {comment.name
            .charAt(0)
            .toUpperCase()}

        </div>

      </div>



      <div className="comment-body">


        <div className="comment-bubble">


          <strong>

            {comment.name}

          </strong>


          <span className="comment-role">

            {comment.role}

          </span>


          <p>

            {comment.text}

          </p>


        </div>



        <div className="comment-actions">


          <button>
            Like
          </button>


          <button>
            Reply
          </button>


          <span>

            {comment.type === "critical"
              ? "Critical"
              : comment.type === "modern"
                ? "Modern reaction"
                : "Supportive"}

          </span>


        </div>


      </div>


    </div>

  );
}



/*
=====================================================
FRIEND COMPONENT
=====================================================
*/

function Friend({ name, image }) {

  return (

    <div className="friend">


      <div className="friend-picture">


        <img

          src={image}

          alt={name}

        />


      </div>


      <span>

        {name}

      </span>


    </div>

  );
}


export default App;