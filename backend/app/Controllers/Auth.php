<?php
namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\UserModel;
use App\Models\TeacherModel;
use Firebase\JWT\JWT;

class Auth extends ResourceController
{
    private $jwtSecret = 'my-super-secret-key-for-test-2026';

    public function options()
    {
        return $this->response->setStatusCode(200);
    }

    public function register()
    {
        $db = \Config\Database::connect();
        $db->transStart();

        $rules = [
            'email'           => 'required|valid_email|is_unique[auth_user.email]',
            'first_name'      => 'required',
            'last_name'       => 'required',
            'password'        => 'required|min_length[6]',
            'university_name' => 'required',
            'gender'          => 'required|in_list[male,female,other]',
            'year_joined'     => 'required|numeric'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $userModel = new UserModel();
        $teacherModel = new TeacherModel();

        $userData = [
            'email'      => $this->request->getVar('email'),
            'first_name' => $this->request->getVar('first_name'),
            'last_name'  => $this->request->getVar('last_name'),
            'password'   => $this->request->getVar('password'),
        ];

        try {
            // Save User
            $userId = $userModel->insert($userData);
            if (!$userId) {
                throw new \Exception("Failed to register user");
            }

            // Save Teacher
            $teacherData = [
                'user_id'         => $userId,
                'university_name' => $this->request->getVar('university_name'),
                'gender'          => $this->request->getVar('gender'),
                'year_joined'     => $this->request->getVar('year_joined'),
            ];
            
            if (!$teacherModel->insert($teacherData)) {
                 throw new \Exception("Failed to register teacher");
            }
            
            $db->transComplete();

            if ($db->transStatus() === false) {
                 return $this->failServerError('Transaction failed');
            }

            return $this->respondCreated([
                'status' => 'success',
                'message' => 'Registration successful',
                'userId' => $userId
            ]);

        } catch (\Exception $e) {
            $db->transRollback();
            return $this->failServerError($e->getMessage());
        }
    }

    public function login()
    {
        $rules = [
            'email'    => 'required|valid_email',
            'password' => 'required'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $userModel = new UserModel();
        $user = $userModel->where('email', $this->request->getVar('email'))->first();

        if (is_null($user)) {
            return $this->failUnauthorized('Invalid login credentials');
        }

        $verify = password_verify($this->request->getVar('password'), $user['password']);
        if (!$verify) {
            return $this->failUnauthorized('Invalid login credentials');
        }

        $issuedAt   = time();
        $expirationTime = $issuedAt + 3600;  // 1 hr expiration
        $payload = array(
            'iat' => $issuedAt,
            'exp' => $expirationTime,
            'uid' => $user['id'],
            'email' => $user['email']
        );

        $token = JWT::encode($payload, $this->jwtSecret, 'HS256');

        return $this->respond([
            'status' => 'success',
            'token' => $token,
            'message' => 'Login successful.'
        ]);
    }
}
