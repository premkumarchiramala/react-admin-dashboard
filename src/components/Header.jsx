// src/components/Header.jsx

function Header({ title }) {
  return (
    <div className="header">
      <h1>{title}</h1>

      <div className="profile-box">
        
        <div>
          <h4>Prem Kumar</h4>
          <p>Admin</p>
        </div>
      </div>
    </div>
  )
}

export default Header