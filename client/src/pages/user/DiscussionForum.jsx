import API_URL from "../../config/api";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DiscussionForum.css";

const DiscussionForum = () => {

  const [discussionList, setDiscussionList] = useState([]);

  const [formData, setFormData] = useState({
    user: "",
    subject: "",
    question: "",
  });

  // ==========================
  // Load Logged In User
  // ==========================

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {

      axios
        .get(API_URL + "/api/user/profile", {
          headers: {
            Authorization: token,
          },
        })

        .then((res) => {

          if (res.data.success) {

            setFormData((prev) => ({
              ...prev,
              user: res.data.user._id,
            }));

            fetchMyDiscussion(res.data.user._id);

          }

        })

        .catch((err) => {

          console.log(err);

        });

    }

  }, []);

  // ==========================
  // Fetch My Questions
  // ==========================

  const fetchMyDiscussion = async (id) => {

    try {

      const res = await axios.get(
        `${API_URL}/api/discussion/my/${id}`
      );

      setDiscussionList(res.data.discussion);

    } catch (err) {

      console.log(err);

    }

  };

  // ==========================
  // Handle Change
  // ==========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // ==========================
  // Submit Question
  // ==========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        API_URL + "/api/discussion/register",
        formData
      );

      alert(res.data.msg);

      if (res.data.success) {

        setFormData({

          ...formData,

          subject: "",

          question: "",

        });

        fetchMyDiscussion(formData.user);

      }

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };
    return (

    <div className="discussion-page">

      <div className="discussion-card">

        <h2>Discussion Forum</h2>

        <p>Ask your questions to the university administration.</p>

        <form onSubmit={handleSubmit}>

          {/* Subject */}

          <div className="form-group">

            <label>Subject</label>

            <input
              type="text"
              name="subject"
              placeholder="Enter Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

          </div>

          {/* Question */}

          <div className="form-group">

            <label>Question</label>

            <textarea
              rows="5"
              name="question"
              placeholder="Write your question..."
              value={formData.question}
              onChange={handleChange}
              required
            ></textarea>

          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Submit Question
          </button>

        </form>

      </div>

      {/* ========================= */}

      {/* My Questions */}

      {/* ========================= */}

      <div className="my-discussion">

        <h2>My Questions</h2>

        {

          discussionList.length === 0 ?

          (

            <p>No Questions Found</p>

          )

          :

          (

            discussionList.map((item) => (

              <div
                key={item._id}
                className="discussion-box"
              >

                <h3>

                  {item.subject}

                </h3>

                <p>

                  <strong>Question :</strong>

                  {item.question}

                </p>

                <p>

                  <strong>Status :</strong>

                  {item.status}

                </p>

                {

                  item.answer && (

                    <div className="answer-box">

                      <strong>Admin Answer :</strong>

                      <p>

                        {item.answer}

                      </p>

                    </div>

                  )

                }

              </div>

            ))

          )

        }

      </div>

    </div>

  );

};

export default DiscussionForum;
