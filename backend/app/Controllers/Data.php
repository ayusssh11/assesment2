<?php
namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\UserModel;
use App\Models\TeacherModel;

class Data extends ResourceController
{
    public function users()
    {
        $userModel = new UserModel();
        // Exclude passwords
        $users = $userModel->select('id, email, first_name, last_name, created_at, updated_at')->findAll();
        return $this->respond(['users' => $users]);
    }

    public function teachers()
    {
        $teacherModel = new TeacherModel();
        // Join with user table to get user details
        $teachers = $teacherModel->select('teachers.*, auth_user.first_name, auth_user.last_name, auth_user.email')
                                 ->join('auth_user', 'auth_user.id = teachers.user_id')
                                 ->findAll();
        return $this->respond(['teachers' => $teachers]);
    }
}
