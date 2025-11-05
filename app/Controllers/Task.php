<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\TaskManager;

class Task extends ResourceController{

    protected $modelName = TaskManager::class;
    protected $returnType = 'array';

    public function show($id=null){

        $data = $this->model->findAll();

        return $this->respond($data);
    }

    public function create(){
        $data = $this->request->getJSON();

        $lastInsertedId = $this->model->insert($data);

        if($lastInsertedId){
            $response = [
                "id" => $lastInsertedId,
                "title" => $data->title,
                "description" => $data->description
            ];
            return $this->respondCreated($response);
        }
    }
    public function delete($id = null){
        if(!$id)return $this->failNotFound(["message" => "Task not found"]);

        if($this->model->delete($id)){
            return $this->respondDeleted(["message" => "Task deleted"]);
        }
        return $this->failNotFound(["message" => "Task not found"]);
        
    }
    public function update($id = null){
        $data = $this->request->getJSON(true);
        
        $this->model->update($id, $data);
        return $this->respond($data);
    }
}