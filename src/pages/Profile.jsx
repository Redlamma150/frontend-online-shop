import React, { useContext, useEffect, useState } from 'react'
import '../styles/Profile.css'
import UserContext from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom';
import { deleteCurrentUser, removeAuthHeaders, updateCurrentUser } from '../services/ApiService';
import ConfirmModal from '../components/ConfirmModal';



const Profile = () => {

    const { currentUser, updateCurrentUserContext, isRequestToGetCurrentUserDone } = useContext(UserContext);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const navigate = useNavigate();

    console.log("Profile - currentUser:", currentUser);



    const [formData, setFormData] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isDeletedAccount, setIsDeletedAccount] = useState(false);
    const [errors, setErrors] = useState({});
    const [errorFromServer, setErrorFromServer] = useState("");
    const [isFormValid, setIsFormValid] = useState(true);

    useEffect(() => {
        if (currentUser) {
            setFormData(currentUser);
        }
    }, [currentUser]);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]*$/; // change: regex for phone validation (is optional & only numbers)

    const validateField = (name, value) => {
        let error = "";
        if (!value.trim() && ["first_name", "last_name", "email"].includes(name)) {
            error = `${name.replace("_", " ")} is required`;
        } else if (name == "email" && !emailRegex.test(value)) {
            error = "Please enter a valid email address."
        } else if (name == "phone" && value.trim() && !phoneRegex.test(value)) {
            error = "Please enter a valid phone number."
        }
        setErrors({
            ...errors,
            [name]: error
        })
    }

    useEffect(() => {
        if (formData) {
            const { first_name, last_name, email } = formData;
            setIsFormValid(
                Boolean(first_name && last_name && email) &&
                Object.values(errors).every(err => !err)
            )
        }
    }, [errors]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
        validateField(name, value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFormValid) return;

        try {
            const { data } = await updateCurrentUser(formData);
            updateCurrentUserContext(data);
            setIsEditing(false);
        } catch (err) {
            console.log(err);
            if (err.status == 400 || err.status == 500) {
                setErrorFromServer(err.response.data);
            }
            if (err.code == "ERR_NETWORK") {
                setErrorFromServer("Network error. Please try again later.");
            }
            setTimeout(() => {
                setErrorFromServer("");
            }, 3000);
        }
    }

    const handleDeleteAccount = async () => {
        try {
            await deleteCurrentUser();
            setIsDeletedAccount(true);
            setTimeout(() => {
                removeAuthHeaders();
                updateCurrentUserContext(null);
                navigate("/");
            }, 3000);
        } catch (err) {
            console.log(err);
            if (err.status == 400 || err.status == 500) {
                setErrorFromServer(err.response.data);
            }
            if (err.code == "ERR_NETWORK") {
                setErrorFromServer("Network error. Please try again later.");
            }
            setTimeout(() => {
                setErrorFromServer("");
            }, 3000);
        }
    }

    <button className='delete-btn' onClick={() => setShowConfirmModal(true)}>
        מחק את החשבון שלך
    </button>


    return (
        <div className='profile'>
            {currentUser &&
                <div>
                    {(formData && !isDeletedAccount) &&
                        <div>
                            <h2 className='center'>Your Profile</h2>
                            <form className='profile-form' onSubmit={handleSubmit}>
                                <div className='form-group'>
                                    <label htmlFor="first_name" className='form-label'>First Name</label>
                                    <input type="text" id="first_name" name='first_name' value={formData.first_name}
                                        className={`form-input ${errors.first_name ? "input-error" : ""}`}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    />
                                    {errors.first_name && <p className='error-text'>{errors.first_name}</p>}
                                </div>
                                <div className='form-group'>
                                    <label htmlFor="last_name" className='form-label'>Last Name</label>
                                    <input type="text" id="last_name" name='last_name' value={formData.last_name}
                                        className={`form-input ${errors.last_name ? "input-error" : ""}`}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    />
                                    {errors.last_name && <p className='error-text'>{errors.last_name}</p>}
                                </div>
                                <div className='form-group'>
                                    <label htmlFor="email" className='form-label'>Email</label>
                                    <input type="email" id="email" name='email' value={formData.email}
                                        className={`form-input ${errors.email ? "input-error" : ""}`}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    />
                                    {errors.email && <p className='error-text'>{errors.email}</p>}
                                </div>
                                <div className='form-group'>
                                    <label htmlFor="phone" className='form-label'>Phone</label>
                                    <input type="tel" id="phone" name='phone' value={formData.phone}
                                        className={`form-input ${errors.phone ? "input-error" : ""}`}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    />
                                    {errors.phone && <p className='error-text'>{errors.phone}</p>}
                                </div>
                                <div className='form-group'>
                                    <label htmlFor="address" className='form-label'>Address</label>
                                    <input type="text" id="address" name='address' value={formData.address}
                                        className={`form-input ${errors.address ? "input-error" : ""}`}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                    />
                                    {errors.address && <p className='error-text'>{errors.address}</p>}
                                </div>

                                {errorFromServer && <p className='error-text'>{errorFromServer}</p>}

                                {!isEditing && <button type='button' className='edit-btn' onClick={() => setIsEditing(true)}>ערוך</button>}
                                {isEditing && <button type='submit' className='save-btn' disabled={!isFormValid}>שמור</button>}
                            </form>
                        </div>
                    }
                    {!isDeletedAccount ? (
                        <>
                            <button className='delete-btn' onClick={() => setShowConfirmModal(true)}>
                                מחק את החשבון שלך
                            </button>
                            {showConfirmModal && (
                                <ConfirmModal
                                    message="אתה בטוח שברצונך למחוק את החשבון שלך? פעולה זו לא ניתנת לביטול."
                                    onConfirm={() => {
                                        setShowConfirmModal(false);
                                        handleDeleteAccount();
                                    }}
                                    onCancel={() => setShowConfirmModal(false)}
                                />
                            )}
                        </>
                    ) : (
                        <h3>החשבון שלך נמחק בהצלחה</h3>
                    )}

                </div>
            }
            {(isRequestToGetCurrentUserDone && !currentUser && !isDeletedAccount) &&
                <div className='center'>
                    <h2>גישה לא מורשת</h2>
                    <h3>אתה נדרש להתחבר למשתמש שלך</h3>
                    <button className='login-btn' onClick={() => navigate("/login")}>Login</button>
                </div>
            }
            {showConfirmModal && (
                <ConfirmModal
                    message="אתה בטוח שברצונך למחוק את החשבון שלך? פעולה זו לא ניתנת לביטול."
                    onConfirm={() => {
                        setShowConfirmModal(false);
                        handleDeleteAccount();
                    }}
                    onCancel={() => setShowConfirmModal(false)}
                />
            )}
        </div>
    )
}

export default Profile