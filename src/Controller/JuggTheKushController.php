<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class JuggTheKushController extends AbstractController
{
    /**
     * @Route("/", name="jugg_the_kush")
     */
    public function index(): Response
    {
        return $this->render('home/index.html.twig');
    }
}
