<?php

namespace App\Models;

use CodeIgniter\Model;

class TaskManager extends Model{
    protected $table = 'TaskManager';
    protected $primaryKey = 'id';
    protected $allowedFields = ['title', 'description', 'finished'];
}