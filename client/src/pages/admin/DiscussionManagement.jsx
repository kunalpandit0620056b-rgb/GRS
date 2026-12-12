import API_URL from "../../config/api";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DiscussionManagement.css";

const DiscussionManagement = () => {
console.log("DiscussionManagement Loaded");
  const [discussionList, setDiscussionList] = useState([]);

  useEffect(() => {

    fetchDiscussion();

  }, []);

  const fetchDiscussion = async () => {

    try {

      const res = await axios.get(
        API_URL + "/api/discussion/show"
      );

      if (res.data.success) {

        setDiscussionList(res.data.discussion);

      }

    } catch (err) {

      console.log(err);

    }

  };

  const handleAnswerChange = (id, value) => {

    setDiscussionList((prev) =>
      prev.map((item) =>
        item._id === id
          ? { ...item, answer: value }
          : item
      )
    );

  };
    // ==========================
  // Submit Answer
  // ==========================

  const submitAnswer = async (id, answer) => {

    if (!answer.trim()) {

      alert("Please Enter Answer");

      return;

    }

    try {

      const res = await axios.patch(

        `${API_URL}/api/discussion/answer/${id}`,

        {

          answer,

        }

      );

      alert(res.data.msg);

      fetchDiscussion();

    }

    catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  return (

    <div className="discussion-management">

      <h2>Discussion Management</h2>

      {

        discussionList.length === 0 ?

        (

          <div className="no-data">

            No Questions Found

          </div>

        )

        :

        (

          discussionList.map((item) => (

            <div
              key={item._id}
              className="discussion-card"
            >

              <h3>

                {item.subject}

              </h3>

              <p>

                <strong>Student :</strong>

                {item.user?.fullName}

              </p>

              <p>

                <strong>Email :</strong>

                {item.user?.email}

              </p>

              <p>

                <strong>Question :</strong>

                {item.question}

              </p>

              <p>

                <strong>Status :</strong>

                <span className={

                  item.status === "Answered"

                  ? "answered"

                  : "pending"

                }>

                  {item.status}

                </span>

              </p>

              <textarea

                rows="4"

                value={item.answer}

                placeholder="Write Answer..."

                onChange={(e) =>

                  handleAnswerChange(

                    item._id,

                    e.target.value

                  )

                }

              />

              <button

                className="answer-btn"

                onClick={() =>

                  submitAnswer(

                    item._id,

                    item.answer

                  )

                }

              >

                {

                  item.status === "Answered"

                  ? "Update Answer"

                  : "Submit Answer"

                }

              </button>

            </div>

          ))

        )

      }

    </div>

  );

};

export default DiscussionManagement;
