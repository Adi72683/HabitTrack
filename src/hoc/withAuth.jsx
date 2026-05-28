function withAuth(Component) {
  return function AuthComponent(props) {
    const isLoggedIn = true;

    if (!isLoggedIn) {
      return (
        <h2>
          Access Denied.Please Login.
        </h2>
      );
    }

    return <Component {...props} />;
  };
}

export default withAuth;