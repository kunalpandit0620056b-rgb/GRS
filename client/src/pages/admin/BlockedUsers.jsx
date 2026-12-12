import React from "react";
import UserManagement from "./UserManagement";

function BlockedUsers() {
  return <UserManagement blockedOnly={true} />;
}

export default BlockedUsers;