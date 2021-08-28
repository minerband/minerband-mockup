<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class MinerbandController extends AbstractController
{
    /**
     * @Route("/", name="minerband")
     */
    public function index(): Response
    {
        return $this->render('minerband/index.html.twig');
    }
}
