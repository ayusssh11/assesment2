<?php
namespace Config;

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

$routes->group('api', function ($routes) {
    $routes->post('register', 'Auth::register');
    $routes->post('login', 'Auth::login');
    $routes->options('register', 'Auth::options');
    $routes->options('login', 'Auth::options');

    // Protected routes (Requires Bearer Token)
    $routes->get('users', 'Data::users', ['filter' => 'authFilter']);
    $routes->get('teachers', 'Data::teachers', ['filter' => 'authFilter']);
    $routes->options('users', 'Auth::options');
    $routes->options('teachers', 'Auth::options');
});
