import {
  Sidebar,
  Menu,
  MenuItem,
  SubMenu,
} from 'react-pro-sidebar';

function App() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar backgroundColor="#0C2D4D">
        <Menu
          menuItemStyles={{
            button: {
              color: '#B6C8D9',

              '&:hover': {
                backgroundColor: '#13395E',
                color: '#FFFFFF',
              },
            },

            icon: {
              color: '#18BCEB',
            },
          }}
        >
          <SubMenu label="Charts">
            <MenuItem>Pie charts</MenuItem>
            <MenuItem>Line charts</MenuItem>
          </SubMenu>

          <MenuItem>Documentation</MenuItem>
          <MenuItem>Calendar</MenuItem>
        </Menu>
      </Sidebar>

      <main style={{ padding: '24px' }}>
        <h1>Dashboard</h1>
        <h2>Themes</h2>
        <h2>Explore</h2>
      </main>
    </div>
  );
}

export default App;