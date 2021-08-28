<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class HashController extends AbstractController
{
    /**
     * @Route("/hash", name="hash")
     */
    public function index(): Response
    {
        return $this->render('hash/index.html.twig', [
            'controller_name' => 'HashController',
        ]);
    }
}
