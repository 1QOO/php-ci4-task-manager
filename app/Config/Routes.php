<?php

use CodeIgniter\Router\RouteCollection;

use App\Controllers\Task;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');
$routes->post('/task', [Task::class, 'create']);
$routes->get('/task', [Task::class, 'show']);
$routes->delete('/task/(:segment)', [Task::class, 'delete']);
$routes->put('/task/(:segment)', [Task::class, 'update']);
