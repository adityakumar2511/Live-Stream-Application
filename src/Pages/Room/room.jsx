import React from "react";
import { useParams } from "react-router-dom";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
const RoomPage = () =>{
  const {roomId} = useParams();
  let myLive = async (element) => {
    const appID = 1042339063;
    const serverSecret = "5b35a5780afb8b65c83ca00a7dbcb67e";
    const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomId,  Date.now().toString(), "Aditya"); //Join the live streaming
    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container: element,
      scenario: {
        mode: ZegoUIKitPrebuilt.LiveStreaming,
        config: {
        },
      },
      sharedLinks:[
        {
          name:"Copy Link",
          url:`http://localhost:5173/room/${roomId}`
        }
      ],
    });
  }
  return(
    <div> 
      <div ref={myLive}/>
    </div>
  )
}
export default RoomPage;