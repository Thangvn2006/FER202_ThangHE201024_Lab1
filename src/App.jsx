import { useState } from 'react'
import './App.css'
const student = {
  id: "STU202601",                      
  fullName: "Ngô Bách Thắng",       
  className: "IT-K15-A",         
  major: "Công nghệ thông tin",           
  avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPuBtPP3PG9giis9_trXmbBYMEL9KLDvzv-g&s",
  hobbies: ["Đá bóng", "Chơi game", "Đọc truyện manga", "Lập trình văn bản"],
  totalLike: 0,
  isOnline: true
};
const StudentCard = ({ name, id, avatar, initialStatus, initialLikes }) => {
  const [isOnline, setIsOnline] = useState(initialStatus);
  const [likes, setLikes] = useState(initialLikes || 0);

  return (
    <div>
      <img 
        src={avatar} 
        alt={name} 
        id='avatar'
      />
      <p  id='name'><strong>{name}</strong></p>
      <p ><strong>MSSV:</strong> {id}</p>
      
      <p style={{ margin: '5px 0' }}>
        <strong>Trạng thái: </strong>
        <span id='status'>
          {isOnline ? "Online" : "Offline"}
        </span>
      </p>

      <div>
        
        {/* NÚT BẤM ĐỔI TRẠNG THÁI */}
        <button id='statusButton'
          onClick={() => setIsOnline(!isOnline)}
        >
          {isOnline ? "Chuyển sang Offline" : "Chuyển sang Online"}
        </button>

        <div id='like'>
          <span id='likeStatus'>👍 Thích: <strong>{likes}</strong></span>
          <button id='likeButton'
            onClick={() => setLikes(likes + 1)} 
          >
            Like
          </button>
        </div>
      </div>
    </div>
  );
}
const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  return (
  <div className="app-container" style={{
    backgroundColor: isDarkMode ? '#1a1a1a' : '#f0f2f5',
    color: isDarkMode ? '#fff' : '#000',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  }}>
    <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
      {isDarkMode ? "☀️ Chuyển nền Sáng" : "🌙 Chuyển nền Đen"}
    </button>

    <div className="card-wrapper"> 
      <StudentCard 
        id={student.id}
        name={student.fullName}
        avatar={student.avatar}
        initialStatus={student.isOnline}
        initialLikes={student.totalLike}
      />
    </div>
  </div>
)
}

export default App
