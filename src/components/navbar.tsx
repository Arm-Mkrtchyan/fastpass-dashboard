import { NavLink } from 'react-router-dom';
import { ROUTE_PATHS } from "@/utils/constants.ts";

export const Navbar = () => {
  const activeLinkStyle: React.CSSProperties = {
    fontWeight: 'bold',
    color: '#2366FB',
  };

  const navStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
  };

  const linkStyle: React.CSSProperties = {
    color: '#3D3D3F',
    textDecoration: 'none',
    fontSize: '1.4rem',
    fontWeight: '600',
  };


  return (
    <nav style={ navStyle }>
      <NavLink
        to={ROUTE_PATHS.SCANNER}
        style={ ({ isActive }) =>
          isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
        }
      >
        Scanner
      </NavLink>
      <NavLink
        to={ROUTE_PATHS.HISTORY}
        style={ ({ isActive }) =>
          isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
        }
      >
        History
      </NavLink>
    </nav>
  )
}
