function Profile() {
    const email = 'usuario@usuario.com';

    return (
        <div>
            <h2>Perfil</h2>
            <p>Email: {email}</p>
            <button>
                Cerrar Sesión.
            </button>
        </div>
    );
}

export default Profile;